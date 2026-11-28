// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.
"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { NodeAssessmentProgress, NodeQuiz, QuizAnswer, QuizResult } from "../assessment";
import type { FocusRelation, PresentationNode } from "../presentation";
import { QuizPanel } from "./QuizPanel";
import { ContentTimeline } from "./ContentTimeline";
import { TIMELINE_LANGUAGE } from "../content";
import { trapFocus } from "./focus";

interface ContentPanelProps {
  readonly node: PresentationNode;
  readonly markdown: string;
  readonly quiz: NodeQuiz | null;
  readonly assessmentProgress: NodeAssessmentProgress | null;
  readonly onQuizSubmit: (answers: readonly QuizAnswer[]) => QuizResult;
  readonly onClose: () => void;
  readonly onComplete: () => void;
  readonly relations: readonly FocusRelation[];
  readonly onRelationSelect: (nodeId: string) => void;
}

const relationRoleLabels: Readonly<Record<FocusRelation["role"], string>> = {
  mutual: "Influência mútua",
  influences: "Influencia",
  "influenced-by": "É influenciado por",
};

/** Where the concept sits: its pillar and short name, e.g. "Boa Empresa · Lucro com propósito". */
export function conceptContext(node: PresentationNode) {
  return node.name === node.clusterName ? node.name : `${node.clusterName} · ${node.name}`;
}

export function ContentPanel({
  node,
  markdown,
  quiz,
  assessmentProgress,
  onQuizSubmit,
  onClose,
  onComplete,
  relations,
  onRelationSelect,
}: ContentPanelProps) {
  // The quiz belongs to the Node it was opened for; a new Node shows its text.
  const [quizNodeId, setQuizNodeId] = useState<string | null>(null);
  const showQuiz = quizNodeId === node.id;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const firstTitleLine = markdown.split("\n").findIndex((line) => line.startsWith("# ")) + 1;

  useEffect(() => closeButtonRef.current?.focus(), [node.id]);

  return (
    <aside
      className="content-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`content-title-${node.id}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
          return;
        }
        trapFocus(event, event.currentTarget);
      }}
    >
      <div className="panel-topline">
        <span className="eyebrow">{conceptContext(node)}</span>
        <button ref={closeButtonRef} className="icon-button" type="button" onClick={onClose}>
          <span aria-hidden="true">×</span>
          <span className="sr-only">Fechar conteúdo</span>
        </button>
      </div>
      {showQuiz && quiz && assessmentProgress ? (
        <QuizPanel key={node.id} quiz={quiz} progress={assessmentProgress} onBack={() => setQuizNodeId(null)} onSubmit={onQuizSubmit} />
      ) : <>
        <h2 id={`content-title-${node.id}`}>{node.description}</h2>
        <div className="markdown-content">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              // The panel title is the h2; the first Markdown h1 repeats the
              // concept name and is hidden. Other headings move one level down.
              h1: ({ node, children }) => node?.position?.start.line === firstTitleLine
                ? null
                : <h3 className="md-h1">{children}</h3>,
              h2: ({ children }) => <h3 className="md-h2">{children}</h3>,
              h3: ({ children }) => <h4 className="md-h3">{children}</h4>,
              h4: ({ children }) => <h5 className="md-h3">{children}</h5>,
              pre: ({ node, children }) => {
                const code = node?.children[0];
                const classes = code?.type === "element" ? code.properties.className : undefined;
                const isTimeline = Array.isArray(classes) && classes.includes(`language-${TIMELINE_LANGUAGE}`);
                if (isTimeline && code?.type === "element") {
                  const source = code.children.map((child) => (child.type === "text" ? child.value : "")).join("");
                  return <ContentTimeline source={source} />;
                }
                return <pre>{children}</pre>;
              },
              table: ({ children }) => (
                // Wide tables scroll sideways; keyboard users need to focus them.
                <div className="markdown-table-wrap" tabIndex={0} role="region" aria-label="Tabela">
                  <table>{children}</table>
                </div>
              ),
            }}
          >
            {markdown}
          </ReactMarkdown>
        </div>
        {relations.length > 0 ? (
          <section className="content-relations" aria-labelledby={`content-relations-${node.id}`}>
            <h3 id={`content-relations-${node.id}`}>Ligações</h3>
            <ul>
              {relations.map((relation) => (
                <li key={relation.connectionId}>
                  <button type="button" onClick={() => onRelationSelect(relation.node.id)}>
                    <span className={`relation-role is-${relation.role}`}>{relationRoleLabels[relation.role]}</span>
                    <strong>{relation.node.name}</strong>
                    <span className="relation-cluster">{relation.node.clusterName}</span>
                    <span className="relation-meaning">{relation.meaning}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {assessmentProgress?.isPassed ? <p className="assessment-status is-passed">✓ Teste aprovado · melhor nota: {assessmentProgress.bestResult!.score.toFixed(1)}/10</p> : assessmentProgress?.isRead ? <p className="assessment-status">✓ Conteúdo concluído · teste disponível</p> : null}
        {quiz ? <button className="quiz-start-button" type="button" onClick={() => setQuizNodeId(node.id)}>Fazer teste <span aria-hidden="true">→</span></button> : null}
        <button className="complete-button" type="button" onClick={onComplete}>Próximo <span aria-hidden="true">→</span></button>
      </>}
    </aside>
  );
}
