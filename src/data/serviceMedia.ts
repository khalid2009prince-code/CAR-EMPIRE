import faceliftImg from '../assets/images/service_facelift_1794659869263.jpg';
import faceliftBeforeImg from '../assets/images/service_facelift_before_1796925096157.jpg';
import wrapImg from '../assets/images/service_wrap_1794659870478.jpg';
import wrapBeforeImg from '../assets/images/service_wrap_before_1796925098839.jpg';
import ppfImg from '../assets/images/service_ppf_1794659870592.jpg';
import ppfBeforeImg from '../assets/images/service_ppf_before_v2_1796927777653.jpg';
import tintImg from '../assets/images/service_tint_1794659871110.jpg';
import tintBeforeImg from '../assets/images/service_tint_before_1796925097533.jpg';
import ceramicImg from '../assets/images/service_ceramic_1794659871538.jpg';
import ceramicBeforeImg from '../assets/images/service_ceramic_before_1796925100410.jpg';
import stitchingImg from '../assets/images/service_stitching_1794659872339.jpg';
import stitchingBeforeImg from '../assets/images/service_stitching_before_1796925102140.jpg';
import polishingImg from '../assets/images/service_polishing_after_v2_1796927780742.jpg';
import polishingBeforeImg from '../assets/images/service_polishing_before_v2_1796927778889.jpg';
import detailingImg from '../assets/images/service_detailing_1794659875148.jpg';
import detailingBeforeImg from '../assets/images/service_detailing_before_1796925102926.jpg';
import aboutStudioImg from '../assets/images/about_studio_clean_1794659890689.jpg';

export interface ServiceComparisonAsset {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  initialSplit?: number;
}

export const SERVICE_IMAGES: Record<string, string> = {
  facelift: faceliftImg,
  wrap: wrapImg,
  ppf: ppfImg,
  tint: tintImg,
  ceramic: ceramicImg,
  stitching: stitchingImg,
  polishing: polishingImg,
  detailing: detailingImg,
};

export const SERVICE_COMPARISON_MEDIA: Record<string, ServiceComparisonAsset> = {
  facelift: {
    before: faceliftBeforeImg,
    after: faceliftImg,
    beforeAlt: 'Factory stock exterior before CAR EMPIRE facelift transformation',
    afterAlt: 'Completed carbon and gold facelift transformation at CAR EMPIRE Dubai',
    initialSplit: 48,
  },
  wrap: {
    before: wrapBeforeImg,
    after: wrapImg,
    beforeAlt: 'Original factory silver paint before CAR EMPIRE vehicle wrap',
    afterAlt: 'Satin black and metallic gold wrap completed at CAR EMPIRE Dubai',
    initialSplit: 50,
  },
  ppf: {
    before: ppfBeforeImg,
    after: ppfImg,
    beforeAlt: 'Unprotected black supercar paint showing rock chips and road rash before CAR EMPIRE Paint Protection Film',
    afterAlt: 'Same black supercar with flawless gloss Paint Protection Film installed at CAR EMPIRE Dubai',
    initialSplit: 54,
  },
  tint: {
    before: tintBeforeImg,
    after: tintImg,
    beforeAlt: 'Clear untinted factory glass before CAR EMPIRE window tinting',
    afterAlt: 'Deep luxury privacy window tinting completed at CAR EMPIRE Dubai',
    initialSplit: 50,
  },
  ceramic: {
    before: ceramicBeforeImg,
    after: ceramicImg,
    beforeAlt: 'Dull unprotected paint with water streaks before ceramic coating',
    afterAlt: 'Mirror-gloss hydrophobic ceramic coating completed at CAR EMPIRE Dubai',
    initialSplit: 50,
  },
  stitching: {
    before: stitchingBeforeImg,
    after: stitchingImg,
    beforeAlt: 'Original plain factory seats before CAR EMPIRE custom seat stitching',
    afterAlt: 'Bespoke gold diamond-quilted Alcantara seats crafted at CAR EMPIRE Dubai',
    initialSplit: 50,
  },
  polishing: {
    before: polishingBeforeImg,
    after: polishingImg,
    beforeAlt: 'Dull black car paint with visible swirl marks and oxidation before CAR EMPIRE machine polishing',
    afterAlt: 'Same black car paint restored to deep mirror gloss and crisp reflections after CAR EMPIRE polishing',
    initialSplit: 52,
  },
  detailing: {
    before: detailingBeforeImg,
    after: detailingImg,
    beforeAlt: 'Dusty road-grimed wheel and door sill before CAR EMPIRE car detailing',
    afterAlt: 'Spotless concours-detailed wheel and cabin sill at CAR EMPIRE Dubai',
    initialSplit: 50,
  },
};

export const ABOUT_STUDIO_IMAGE = aboutStudioImg;
