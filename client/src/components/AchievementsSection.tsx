import { Trophy, Smartphone } from "lucide-react";

export default function AchievementsSection() {
  return (
    <section className="py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" data-testid="achievements-title">
            Achievements & <span className="text-primary">Competitions</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="gradient-border" data-testid="achievement-coding-contest">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Trophy className="text-primary" size={20} />
                  <h3 className="text-lg font-semibold text-foreground">Coding Contest Achievement</h3>
                </div>
                <p className="text-muted-foreground">Top 100 (38th out of 900 participants) in departmental coding contest, demonstrating exceptional problem-solving skills.</p>
              </div>
            </div>

            <div className="gradient-border" data-testid="achievement-appathon">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Smartphone className="text-primary" size={20} />
                  <h3 className="text-lg font-semibold text-foreground">24-Hour Appathon</h3>
                </div>
                <p className="text-muted-foreground">Participated in 24-hour Appathon and developed a mobile app that impressed the juries with innovative features and design.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
