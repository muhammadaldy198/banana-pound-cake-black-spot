import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const recipe = `BLACK-SPOT BANANA POUND CAKE
Use 1 lb (454 g) each flour, soft butter, sugar, shelled eggs (about 9) and peeled black-spotted bananas; plus 10 g baking powder, 6 g salt, 10 ml vanilla.
1. Heat oven to 325°F (165°C); line two greased 9x5 in (23x13 cm) loaf pans.
2. Whisk flour, baking powder, salt. Beat butter and sugar 4 minutes till pale; add eggs one at a time, scraping bowl.
3. Coarsely mash bananas with vanilla; fold in, then flour in 3 additions until no dry streaks remain.
4. Divide, level, bake 70-85 minutes until deep golden, springy, skewer showing moist crumbs not wet batter. Cool 15 minutes in pans, 1 hour on rack.
Variations: A) Swap 100 g flour for cocoa; fold in 150 g chocolate chunks. B) Add zest of 2 lemons, 200 g blueberries tossed in 8 g flour.
Tips: Moist—moist crumbs mean done; never overbake. Rise—room-temperature eggs, gentle folding keep air. Banana—black spots mean peak sweetness; coarse mash leaves fragrant pockets.
Tender, caramel-golden, unmistakably banana.`;

// Keep the finished text exactly as tested.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
chmodSync("/output/entry.txt", 0o644);
