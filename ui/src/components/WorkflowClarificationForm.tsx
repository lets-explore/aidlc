import type { WorkflowClarification } from '../services/workflow-ui.service';

type WorkflowClarificationFormProps = {
  questions: WorkflowClarification[];
  answers: Record<string, string>;
  onAnswerChange: (questionId: string, answer: string) => void;
};

export default function WorkflowClarificationForm({ questions, answers, onAnswerChange }: WorkflowClarificationFormProps) {
  if (questions.length === 0) return null;

  return (
    <section className="workflow-clarification-panel" aria-label="Open clarification questions">
      <div className="workflow-clarification-heading">
        <span className="workflow-section-kicker">Review required</span>
        <h2>Clarifications</h2>
        <p className="workflow-clarification-guidance">Answer each question before approving the review.</p>
      </div>
      <div className="workflow-clarification-list">
        {questions.map((question, index) => {
          const inputId = `workflow-clarification-${index}`;
          return (
            <div className="workflow-clarification-item" key={question.id}>
              <label htmlFor={inputId}>
                <span className="workflow-clarification-source">{index + 1}. {question.artifactName}</span>
                <span>{question.question}</span>
              </label>
              <textarea
                id={inputId}
                rows={3}
                value={answers[question.id] || ''}
                onChange={(event) => onAnswerChange(question.id, event.target.value)}
                placeholder="Enter the clarification response"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
