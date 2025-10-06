import { pendingRequests } from '../../-mock-data'
import { RequestCard } from './request-card'

const RequestTab = () => {
  return (
    <div>
      <div className="mb-5 sm:mb-6 p-3 sm:p-4 rounded-lg lg:rounded-xl bg-primary/5 border border-primary/20">
        <p className="text-xs sm:text-sm text-muted-foreground text-center">
          You have{' '}
          <span className="font-semibold text-foreground">
            {pendingRequests.length} pending requests
          </span>
        </p>
      </div>
      <div className="space-y-2.5 sm:space-y-3">
        {pendingRequests.map((request) => (
          <RequestCard key={request.id} {...request} />
        ))}
      </div>
    </div>
  )
}

export default RequestTab
