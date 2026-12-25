import { Panel } from '@/components/common/Panel'
import { dateTime } from '@/lib/format'
import { JOB_STATUS } from '@/lib/labels'

export function JobHistory({ history }) {
  return (
    <Panel title="Status history" padded>
      <ol className="grid gap-3">
        {history.toReversed().map((step, index) => (
          <li key={`${step.changedAt}:${step.to}`} className="flex gap-3 text-sm">
            <span className={`mt-1.5 size-2 shrink-0 rounded-full ${index === 0 ? 'bg-brand-amber' : 'bg-input'}`} aria-hidden />
            <span>
              <span className="font-medium">{JOB_STATUS[step.to]}</span>
              <br />
              <span className="text-xs text-muted-foreground">
                {dateTime(step.changedAt)}, {step.userName}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </Panel>
  )
}
