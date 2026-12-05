import React from "react";
import {
  COMMENT_TIERS, BONUSES, LUCKY_DRAW_POSTS, STREAK_BONUS, STREAK_EVERY,
  STREAK_FROM_QUEST, COMMENT_WINDOW_HOURS
} from "../config.js";

const TIER_TONES = ["pink", "gold", "cyan", "violet"];

export default function Rules() {
  const streakExample = Array.from({ length: STREAK_EVERY }, (_, i) => STREAK_FROM_QUEST + i);

  return (
    <section className="table rules" aria-labelledby="rules-title">
      <h2 id="rules-title">House rules</h2>

      <h3>Comment early, score more</h3>
      <p className="sub">Points for a comment depend on how soon it lands after the quest is posted.</p>
      <ol className="ladder">
        {COMMENT_TIERS.map((t, i) => (
          <li key={t.when}>
            <span className={`chip ${TIER_TONES[i % TIER_TONES.length]}`} aria-hidden="true">+{t.points}</span>
            <span className="when"><b className="sr">{t.points} points: </b>{t.when}</span>
          </li>
        ))}
        <li className="dead">
          <span className="chip void" aria-hidden="true">0</span>
          <span className="when"><b className="sr">0 points: </b>After {COMMENT_WINDOW_HOURS} hours</span>
        </li>
      </ol>

      <h3>Bonus chips</h3>
      <ul className="chips">
        {BONUSES.map(b => (
          <li key={b.label}>
            <span className={`chip ${b.tone}`} aria-hidden="true">+{b.points}</span>
            <span className="label"><b className="sr">{b.points} points: </b>{b.label}</span>
          </li>
        ))}
        <li>
          <span className="chip green" aria-hidden="true">+{STREAK_BONUS}</span>
          <span className="label">
            <b className="sr">{STREAK_BONUS} points: </b>
            Streak: every {STREAK_EVERY} quests in a row you comment on, counted from Quest {STREAK_FROM_QUEST}. Added automatically.
          </span>
        </li>
      </ul>

      <h3>Lucky draw</h3>
      <p className="draw">
        <span className="pips big" aria-hidden="true">
          {Array.from({ length: LUCKY_DRAW_POSTS }, (_, k) => <i key={k} className="on" />)}
        </span>
        Comment on <b>{LUCKY_DRAW_POSTS} different quests</b> and you’re in the lucky draw, whatever your rank.
      </p>

      <h3>The fine print</h3>
      <ul className="fineprint">
        <li>
          <b>The {COMMENT_WINDOW_HOURS}-hour rule:</b> a comment counts only if it’s posted within {COMMENT_WINDOW_HOURS} hours
          of that quest being shared. Comments after that get no points, even on an older quest.
        </li>
        <li>The hour is judged by the time LinkedIn shows on your comment compared with the time on the post.</li>
        <li>
          Streak example: comment on Quests {streakExample.join(", ").replace(/, (\d+)$/, " and $1")} and you get +{STREAK_BONUS}.
          Quests before Quest {STREAK_FROM_QUEST} don’t count toward a streak.
        </li>
        <li>
          <b>One repost per quest:</b> only one repost counts on each quest. Repost more than once and you get
          the higher one: +20 if any of them has a line of your own, otherwise +10.
        </li>
        <li>The daily winner bonus is added to the quest that winning comment was on.</li>
        <li>Comment in your own words. A beginner question counts.</li>
        <li>The Quest Masters check every comment by hand, so points can take a few hours to show up.</li>
      </ul>
    </section>
  );
}
