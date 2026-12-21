// Un short = une Composition. NipponFlash : ajouter une ligne par vidéo (import + <Composition>).
import React from "react";
import { Composition } from "remotion";
import "./fonts.css";
import { Short } from "./moteur/engine";
import { EXEMPLE } from "./shorts/exemple";
import { TESTYUKI } from "./shorts/testyuki";
import { TROISERREURS } from "./shorts/troiserreurs";
import { MASQUES } from "./shorts/masques";
import { COMBIEN } from "./shorts/combien";
import { NOUVELAN } from "./shorts/nouvelan";
import { REVERENCE } from "./shorts/reverence";
import { SUMIMASEN } from "./shorts/sumimasen";
import { OSHAKU } from "./shorts/oshaku";
import { OMIKUJI } from "./shorts/omikuji";
import { NENGAJO } from "./shorts/nengajo";
import { OSOJI } from "./shorts/osoji";
import { GATEAUNOEL } from "./shorts/gateaunoel";
import { PETITDEJ } from "./shorts/petitdej";
import { FILEATTENTE } from "./shorts/fileattente";
import { OMIYAGE } from "./shorts/omiyage";
import { OSHIYA_SHORT } from "./shorts/oshiya";
import { KOTATSU } from "./shorts/kotatsu";
import { GARES } from "./shorts/gares";
import { NOELJAPON } from "./shorts/noeljapon";
import { SUPERSTITIONS } from "./shorts/superstitions";

const C = (d: any) => <Composition key={d.id} id={d.id} component={() => <Short d={d} />} durationInFrames={d.frames} fps={30} width={1080} height={1920} />;
export const RemotionRoot: React.FC = () => <>{[EXEMPLE, TESTYUKI, TROISERREURS, REVERENCE, OMIYAGE, OSHIYA_SHORT, COMBIEN, FILEATTENTE, KOTATSU, SUMIMASEN, GARES, OSHAKU, NOELJAPON, OMIKUJI, SUPERSTITIONS, NENGAJO, OSOJI, MASQUES, NOUVELAN, GATEAUNOEL, PETITDEJ].map(C)}</>;
