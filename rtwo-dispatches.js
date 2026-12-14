/* ==========================================================================
   rtwo-dispatches.js — Single-Source Dispatch Ingestion for /rtwo
   Calibrated to domain: "ROUTETWO" and exact WIB quadrant keys
   ========================================================================== */
(function (global) {
  "use strict";

  const RTWO_DISPATCHES = [
    {
      domain: "ROUTETWO",
      id: "R2_EDDIE",
      label: "R2_EDDIE • Eddie Polder (Hemet → Colton)",
      sortYear: 1972,
      date: "Early Adulthood // Logged Dec 13, 2026",
      place: "Hemet, CA → Colton, CA",
      quadrant: "Q3: Southern California",
      terms: [
        "Eddie Polder", "Hemet", "Colton", "Opoe", "Johanna Polder",
        "VW Van", "Uncle John", "Gary", "Marion", "Beverly", "Polder Family"
      ],
      title: "Eddie Polder — Hemet to Colton & Family Lineage",
      deck: "A cousin of many, Uncle John's oldest and Betty Jo's nephew: Eddie passed away young in Hemet, leaving a VW van that Opoe drove Bill out to bring back to Colton.",
      intake: [
        "Among the wide circle of Polder and Tonnesen cousins across Southern California—where Uncle John's boys Eddie, Gary, and Marion stood as Mom Betty Jo's nephews on the Dutch maternal line, while Dad's older sister Beverly raised eight children on the paternal side—Eddie Polder was Uncle John's oldest.",
        "Eddie died young at a behavioral clinic in Hemet, in what was likely a suicide. Afterward, Grandmother Johanna ('Opoe') Polder drove Bill out from the Inland Empire to Hemet so he could drive Eddie's VW van back home to Colton.",
        "Logged into the Route 2 ledger in December 2026, R2_EDDIE preserves both the Hemet-to-Colton recovery drive with Opoe and the broader Polder/Tonnesen family tree—keeping Eddie mourned and missed in the permanent record."
      ],
      interpretation: [
        "Anchors the Inland Empire family loss and the Hemet-to-Colton VW van drive with Opoe inside Quadrant 3 (Q3: Southern California).",
        "Maps the intersecting Polder (Uncle John; Eddie, Gary, Marion) and Tonnesen (Aunt Beverly's eight children) cousin branches directly onto the master survey sheet."
      ],
      blurbs: [
        "Opoe drove me out to Hemet after Eddie died young at the behavioral clinic, and I drove his VW van back to Colton—Eddie Polder, Uncle John's oldest, mourned and missed."
      ],
      visuals: [
        {
          caption: "FIG. R2_EDDIE — Hemet to Colton Recovery Traverse & Polder/Tonnesen Lineage",
          svg: `<svg viewBox="0 0 600 124" width="100%" style="display:block;">
                  <rect x="20" y="10" width="560" height="104" fill="#fffdf9" stroke="#2b2925" stroke-width="1.5"/>
                  <line x1="85" y1="54" x2="515" y2="54" stroke="#3E363F" stroke-width="2.2"/>
                  <circle cx="85"  cy="54" r="6.5" fill="#9C2A20"/><text x="85"  y="37" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="bold" fill="#9C2A20">HEMET, CA</text><text x="85"  y="72" text-anchor="middle" font-family="monospace" font-size="7.5" fill="#5a554c">Eddie Polder</text><text x="85"  y="83" text-anchor="middle" font-family="monospace" font-size="7" fill="#5a554c">Uncle John's Oldest</text>
                  <circle cx="300" cy="54" r="5.5" fill="#3E363F"/><text x="300" y="37" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="bold" fill="#1a1917">OPOE + VW VAN</text><text x="300" y="72" text-anchor="middle" font-family="monospace" font-size="7.5" fill="#5a554c">Driven Out by Opoe</text><text x="300" y="83" text-anchor="middle" font-family="monospace" font-size="7" fill="#5a554c">Drove Van Back</text>
                  <circle cx="515" cy="54" r="6" fill="#697A21"/><text x="515" y="37" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="bold" fill="#697A21">COLTON, CA</text><text x="515" y="72" text-anchor="middle" font-family="monospace" font-size="7.5" fill="#1a1917">Gary, Marion &amp; Cousins</text><text x="515" y="83" text-anchor="middle" font-family="monospace" font-size="7" fill="#5a554c">Mourned &amp; Missed</text>
                  <text x="300" y="103" text-anchor="middle" font-family="monospace" font-size="8" font-weight="bold" fill="#1a1917">R2_EDDIE // POLDER &amp; TONNESEN LINEAGE // ROUTETWO</text>
                </svg>`
        }
      ]
    },
    {
      domain: "ROUTETWO",
      id: "R2_BELMONT67",
      label: "R2_BELMONT67 • Belmont Shore (1967)",
      sortYear: 1967,
      date: "1966–1967 Arc // Logged Dec 13, 2026",
      place: "Lennox • Westminster • Belmont Shore • Colton",
      quadrant: "Q3: Southern California",
      terms: [
        "Intoxicated Belmont Shore 1967", "Firmona 2", "Lennox", "Firmona and Imperial",
        "Near Miss", "Westminster", "La Quinta High School", "Cherry Avenue",
        "Signal Hill", "Grandma Pearl", "Belmont Shore", "Colton"
      ],
      title: "Intoxicated Belmont Shore (1967) — Firmona 1966 & The Colton ↔ Long Beach Seesaw",
      deck: "Dad leaving from Firmona 2 and the Near Miss in 1966, the Lancer run to Westminster, Cherry Avenue, and the 1967 Belmont Shore shop move—returning to Grandma's $50 rich and otherwise intact.",
      intake: [
        "In 1966, Dad left from the second house on Firmona in Lennox ('Firmona 2') and never returned home. Late on the night of the Near Miss incident at Dad's bar at Firmona and Imperial in Lennox, Mom Betty Jo, Mike, David, and Bill loaded their possessions into the Lancer and drove south to Westminster for a one-year stay anchored by a stellar sophomore year at La Quinta High School.",
        "Early in that 1966 stretch, longing to be with Dad in Long Beach, 16-year-old Bill walked south along the left side of Cherry Avenue just above Signal Hill—where two patrol officers pulled over from the opposite lane, asked 'What ship are you from?', and held him overnight in a single-bed cell while calling Dad at Grandma Pearl's.",
        "In 1967, inside the ongoing oscillation between Long Beach and Colton, an employment-office work order placed Bill on a one- or two-day job clearing out a closing shop on the main drag in Belmont Shore. The proprietor—who had closed his lease and lived upstairs—was overly friendly, worked him hard all day, and kept plying him with Budweiser throughout the shift. Exhausted at five o'clock, Bill followed him up to the apartment to get paid; when the man locked the door behind them and offered another drink, Bill—feeling woozy—took the check and walked out immediately, barely making it back to Grandma Pearl's, $50 rich and otherwise intact."
      ],
      interpretation: [
        "Seals the complete 1967 Belmont Shore titular episode while maintaining the strict chronological separation from the 1966 Lennox and Cherry Avenue sequence.",
        "Maps the foundational Southern California seesaw inside Quadrant 3 (Q3: Southern California)—linking Westminster, Belmont Shore/Long Beach, and Colton into a continuous geographic loop."
      ],
      blurbs: [
        "He locked the door behind me at five o'clock after plying me with Bud all day moving his shop on the main drag in Belmont Shore—I took the check, walked right out, and barely got back to Grandma's, $50 rich and otherwise intact."
      ],
      visuals: [
        {
          caption: "FIG. R2_BELMONT67 — 1966–1967 Trajectory & The Colton ↔ Long Beach Seesaw",
          svg: `<svg viewBox="0 0 600 124" width="100%" style="display:block;">
                  <rect x="20" y="10" width="560" height="104" fill="#fffdf9" stroke="#2b2925" stroke-width="1.5"/>
                  <line x1="75" y1="54" x2="525" y2="54" stroke="#3E363F" stroke-width="2.2"/>
                  <circle cx="75"  cy="54" r="6" fill="#3E363F"/><text x="75"  y="37" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="bold" fill="#1a1917">LENNOX '66</text><text x="75"  y="72" text-anchor="middle" font-family="monospace" font-size="7.5" fill="#5a554c">Firmona 2 // Near Miss</text><text x="75"  y="83" text-anchor="middle" font-family="monospace" font-size="7" fill="#5a554c">Firmona &amp; Imperial</text>
                  <circle cx="225" cy="54" r="5.5" fill="#697A21"/><text x="225" y="37" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="bold" fill="#697A21">WESTMINSTER</text><text x="225" y="72" text-anchor="middle" font-family="monospace" font-size="7.5" fill="#5a554c">La Quinta HS (10th)</text><text x="225" y="83" text-anchor="middle" font-family="monospace" font-size="7" fill="#5a554c">Cherry Ave Walk '66</text>
                  <circle cx="375" cy="54" r="6.5" fill="#9C2A20"/><text x="375" y="37" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="bold" fill="#9C2A20">BELMONT '67</text><text x="375" y="72" text-anchor="middle" font-family="monospace" font-size="7.5" fill="#1a1917">Shop Move // $50 Rich</text><text x="375" y="83" text-anchor="middle" font-family="monospace" font-size="7" fill="#5a554c">Back to Grandma's Intact</text>
                  <circle cx="525" cy="54" r="6" fill="#3E363F"/><text x="525" y="37" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="bold" fill="#1a1917">COLTON LOOP</text><text x="525" y="72" text-anchor="middle" font-family="monospace" font-size="7.5" fill="#1a1917">Colton ↔ Long Beach</text><text x="525" y="83" text-anchor="middle" font-family="monospace" font-size="7" fill="#5a554c">Eternal Seesaw</text>
                  <text x="300" y="103" text-anchor="middle" font-family="monospace" font-size="8" font-weight="bold" fill="#1a1917">R2_BELMONT67 // Q3 SOUTHERN CALIFORNIA // ROUTETWO</text>
                </svg>`
        }
      ]
    },
    {
      domain: "ROUTETWO",
      id: "R2_COQUILLE",
      label: "R2_COQUILLE • Coquille (Ancestral Home)",
      sortYear: 2026,
      date: "Ancestral Anchor // Logged Dec 14, 2026",
      place: "Coquille, OR",
      quadrant: "Q1: Pacific Northwest",
      terms: [
        "Coquille", "Ancestral Home", "Michael Tonnesen (Mike)", "ARMike",
        "Joreen", "Kori", "Sharron", "Ralph", "Golden Triangle"
      ],
      title: "Coquille, Oregon — The Ancestral Home & Northern Pole",
      deck: "Designated as the ancestral home in the Coquille River Valley: anchoring family roots, brother Mike's residence, and the northern terminus of the Western circuit.",
      intake: [
        "Set in the Coquille River Valley along Oregon's South Coast, Coquille stands in the Route 2 archive as the ancestral home and the northern anchor of the Golden Triangle—balancing the Southern California baseline in Colton and Long Beach and the Eastern Sierra spine along US-395.",
        "For years, Coquille was home to younger brother Michael ('Mike') Tonnesen—Colton High honors graduate (1971), driver of his Ford Mustang ('Hotrod') and Dodge Ram, and collaborator on the Adventure Road Trips archive (wallycad.com/armike)—alongside his late wife Joreen, stepdaughters Kori and Sharron, and longtime local friend Ralph.",
        "Logged into the Route 2 ledger in December 2026, R2_COQUILLE locks the ancestral home, family circle, and northern terminal coordinate into the permanent record."
      ],
      interpretation: [
        "Establishes Quadrant 1's primary northern anchor (Q1: Pacific Northwest), closing the long-axis triangle connecting Southern California, the Eastern Sierra, and Oregon.",
        "Ties personal family genealogy ('the ancestral home') directly into the wallycad.com/armike tribute archive and the RouteTwo geographic index."
      ],
      blurbs: [
        "Coquille, the ancestral home—anchoring Mike's corner of the Coquille River Valley and the northern pole of the Golden Triangle."
      ],
      visuals: [
        {
          caption: "FIG. R2_COQUILLE — Coquille Ancestral Anchor & Golden Triangle Northern Terminus",
          svg: `<svg viewBox="0 0 600 124" width="100%" style="display:block;">
                  <rect x="20" y="10" width="560" height="104" fill="#fffdf9" stroke="#2b2925" stroke-width="1.5"/>
                  <line x1="85" y1="54" x2="515" y2="54" stroke="#3E363F" stroke-width="2.2"/>
                  <circle cx="85"  cy="54" r="6" fill="#3E363F"/><text x="85"  y="37" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="bold" fill="#1a1917">SO-CAL BASE</text><text x="85"  y="72" text-anchor="middle" font-family="monospace" font-size="7.5" fill="#5a554c">Colton &amp; Long Beach</text><text x="85"  y="83" text-anchor="middle" font-family="monospace" font-size="7" fill="#5a554c">Southern Pole</text>
                  <circle cx="300" cy="54" r="5.5" fill="#697A21"/><text x="300" y="37" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="bold" fill="#697A21">US-395 / EUGENE</text><text x="300" y="72" text-anchor="middle" font-family="monospace" font-size="7.5" fill="#5a554c">Bishop / Cascades Corridor</text><text x="300" y="83" text-anchor="middle" font-family="monospace" font-size="7" fill="#5a554c">Northbound Spine</text>
                  <circle cx="515" cy="54" r="6.5" fill="#9C2A20"/><text x="515" y="37" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="bold" fill="#9C2A20">COQUILLE, OR</text><text x="515" y="72" text-anchor="middle" font-family="monospace" font-size="7.5" fill="#1a1917">The Ancestral Home</text><text x="515" y="83" text-anchor="middle" font-family="monospace" font-size="7" fill="#5a554c">Mike, Joreen, Kori, Sharron, Ralph</text>
                  <text x="300" y="103" text-anchor="middle" font-family="monospace" font-size="8" font-weight="bold" fill="#1a1917">R2_COQUILLE // ANCESTRAL HOME &amp; NORTHERN POLE // ROUTETWO</text>
                </svg>`
        }
      ]
    }
  ];

  // Merge into FUNNEL in place (dedupes by id, keeps chronological sort within ROUTETWO)
  global.ingestRtwoDispatches = function (targetArray) {
    if (!Array.isArray(targetArray)) return;
    const incomingIds = new Set(RTWO_DISPATCHES.map(d => d.id));
    const kept = targetArray.filter(item => !incomingIds.has(item.id));
    const merged = kept.concat(RTWO_DISPATCHES);
    merged.sort((a, b) => (a.sortYear || 0) - (b.sortYear || 0));
    targetArray.splice(0, targetArray.length, ...merged);
  };
})(window);
