import TournamentCard from '../TournamentCard'
import fpsImage from '@assets/generated_images/FPS_tournament_banner_f1a77c00.png'

export default function TournamentCardExample() {
  return (
    <div className="p-8 bg-gradient-to-br from-slate-900 to-purple-900/30">
      <div className="max-w-sm">
        <TournamentCard
          id="1"
          title="Pro League Championship Finals"
          game="Counter-Strike 2"
          image={fpsImage}
          prizePool="$5,000"
          participants={24}
          maxParticipants={32}
          startDate="Dec 15"
          entryFee="$25"
          status="open"
          onJoin={() => console.log('Join tournament clicked')}
        />
      </div>
    </div>
  )
}
