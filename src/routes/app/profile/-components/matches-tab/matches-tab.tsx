import { recentMatches } from "../mock-data"
import MatchCard from "./match-card"

const MatchesTab = () => {
  return (
    <div className="space-y-2.5 sm:space-y-3">
      {recentMatches.map((match) => (
        <MatchCard key={match.id} {...match} />
      ))}
    </div>
  )
}

export default MatchesTab
