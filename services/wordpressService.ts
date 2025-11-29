
import { Post, Category } from '../types';

// Helper for vendor block
const getVendorBlock = (peptide: string, slug: string) => `
<div class="my-8 bg-[#0A0A0A] border border-emerald-500/30 p-6 rounded-sm relative overflow-hidden group not-prose">
  <div class="absolute top-0 right-0 bg-emerald-500 text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
    Verified Research Source
  </div>
  <div class="flex flex-col md:flex-row justify-between items-center gap-6">
    <div>
      <div class="flex items-center space-x-2 mb-1">
        <h4 class="text-emerald-400 font-bold uppercase tracking-widest text-xs">Research Peptides</h4>
      </div>
      <h3 class="text-xl font-bold text-white mb-2">Buy ${peptide} from Embody Peptides</h3>
      <p class="text-gray-400 text-sm max-w-md">
        Premium lyophilized powder for laboratory research. >99% purity verified by HPLC. Fast, reliable shipping for researchers.
      </p>
    </div>
    <a href="https://embodypeptides.com/${slug}" target="_blank" rel="nofollow noopener" class="whitespace-nowrap bg-white text-black px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-emerald-400 hover:text-black transition-all transform hover:-translate-y-1">
      Visit Store
    </a>
  </div>
</div>
`;

// Initial Seed Data - Top 10 Peptides
const INITIAL_POSTS: Post[] = [
  {
    id: 'semaglutide',
    title: "Semaglutide Protocol: Mechanisms & Weight Management",
    excerpt: "A comprehensive analysis of the GLP-1 receptor agonist that has revolutionized metabolic health and weight loss research.",
    content: `
      ${getVendorBlock('Semaglutide (GLP-1)', 'products/semaglutide')}
      <h2>Introduction</h2>
      <p>Semaglutide is a derivative of the naturally occurring glucagon-like peptide-1 (GLP-1). It acts as a GLP-1 receptor agonist, mimicking the effects of the endogenous hormone. Originally developed for type 2 diabetes, its efficacy in weight management has made it a primary subject of modern metabolic research.</p>
      
      <h2>Mechanism of Action</h2>
      <p>Semaglutide functions by binding to GLP-1 receptors in the pancreas and the brain. In the pancreas, it stimulates insulin secretion in a glucose-dependent manner and reduces glucagon secretion. In the brain, particularly the hypothalamus, it signals satiety, significantly reducing appetite and food intake.</p>
      
      <h2>Research Findings</h2>
      <ul>
        <li><strong>Weight Loss:</strong> Clinical trials (STEP) demonstrated significant weight reduction compared to placebo.</li>
        <li><strong>Cardiovascular Health:</strong> Evidence suggests potential benefits in reducing major adverse cardiovascular events (MACE).</li>
        <li><strong>Glycemic Control:</strong> Highly effective at lowering HbA1c levels.</li>
      </ul>
      
      <blockquote>"Semaglutide represents a paradigm shift in the pharmacological treatment of obesity, bridging the gap between lifestyle intervention and bariatric surgery."</blockquote>
      
      <h2>Dosing Protocols (Research Only)</h2>
      <p>Typical research protocols involve a titration schedule to mitigate gastrointestinal side effects. Starting at 0.25mg weekly and escalating every 4 weeks to a maintenance dose of 2.4mg weekly.</p>
    `,
    date: new Date().toISOString(),
    author: "Dr. R. Metabolism",
    category: "Metabolic",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["Semaglutide", "Weight Loss", "GLP-1"],
    targetKeyword: "Semaglutide research",
    seoScore: 95,
    status: 'published'
  },
  {
    id: 'tirzepatide',
    title: "Tirzepatide: The Dual Agonist Revolution",
    excerpt: "Exploring the synergistic effects of GIP and GLP-1 receptor agonism in Tirzepatide for superior metabolic outcomes.",
    content: `
      ${getVendorBlock('Tirzepatide', 'products/tirzepatide')}
      <h2>Overview</h2>
      <p>Tirzepatide is a novel "twincretin" peptide, acting as a dual agonist for both the glucose-dependent insulinotropic polypeptide (GIP) and glucagon-like peptide-1 (GLP-1) receptors. This dual mechanism appears to offer superior efficacy over selective GLP-1 agonists.</p>
      
      <h2>GIP vs. GLP-1</h2>
      <p>While GLP-1 primarily inhibits appetite and gastric emptying, GIP complements this by improving lipid metabolism and enhancing insulin sensitivity in adipose tissue. The combination results in a synergistic effect on weight loss and glycemic control.</p>
      
      <h2>Clinical Data</h2>
      <p>In the SURPASS clinical trials, Tirzepatide showed unprecedented reductions in HbA1c and body weight, surpassing results typically seen with Semaglutide alone.</p>
    `,
    date: new Date(Date.now() - 86400000).toISOString(),
    author: "Research Team",
    category: "Metabolic",
    imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["Tirzepatide", "GIP", "GLP-1"],
    targetKeyword: "Tirzepatide benefits",
    seoScore: 92,
    status: 'published'
  },
  {
    id: 'bpc-157',
    title: "BPC-157: The Wolverine Compound",
    excerpt: "Deep dive into Body Protection Compound-157, the peptide famous for accelerating tendon, ligament, and gut healing.",
    content: `
      ${getVendorBlock('BPC-157', 'products/bpc-157')}
      <h2>Introduction</h2>
      <p>BPC-157 (Body Protection Compound-157) is a pentadecapeptide derived from human gastric juice. It is cytoprotective and renowned for its systemic healing properties.</p>
      
      <h2>Angiogenesis and Repair</h2>
      <p>One of the primary mechanisms of BPC-157 is the stimulation of angiogenesis—the formation of new blood vessels. This is critical for healing avascular tissues like tendons and ligaments, which typically heal poorly due to lack of blood flow.</p>
      
      <h2>Gut Health</h2>
      <p>Originally discovered in the stomach, BPC-157 has profound effects on gastrointestinal integrity, showing promise in treating ulcers, IBS, and leaky gut syndrome.</p>
    `,
    date: new Date(Date.now() - 172800000).toISOString(),
    author: "J. Smith, PhD",
    category: "Recovery",
    imageUrl: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["BPC-157", "Healing", "Tendons"],
    targetKeyword: "BPC-157 recovery",
    seoScore: 98,
    status: 'published'
  },
  {
    id: 'tb-500',
    title: "TB-500 (Thymosin Beta-4): Cellular Motility",
    excerpt: "Understanding how TB-500 influences actin polymerization to drive muscle recovery and reduce inflammation.",
    content: `
      ${getVendorBlock('TB-500', 'products/tb-500')}
      <h2>What is TB-500?</h2>
      <p>TB-500 is a synthetic fraction of the protein Thymosin Beta-4. It plays a vital role in the protection, regeneration, and remodeling of injured or damaged tissues.</p>
      
      <h2>Mechanism: Actin Sequestration</h2>
      <p>TB-500 functions by upregulating actin, a cell-building protein essential for cell structure and movement. This facilitates cell migration to the site of injury, accelerating the repair process.</p>
      
      <h2>Synergy with BPC-157</h2>
      <p>Research often combines TB-500 with BPC-157. While BPC-157 focuses on angiogenesis and connective tissue, TB-500 focuses on muscle tissue and inflammation control.</p>
    `,
    date: new Date(Date.now() - 250000000).toISOString(),
    author: "Dr. A. Scientist",
    category: "Recovery",
    imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["TB-500", "Muscle", "Inflammation"],
    targetKeyword: "TB-500 dosage",
    seoScore: 89,
    status: 'published'
  },
  {
    id: 'ghk-cu',
    title: "GHK-Cu: The Copper Peptide for Skin & Hair",
    excerpt: "The science behind GHK-Cu's ability to stimulate collagen production, remodel skin, and promote hair growth.",
    content: `
      ${getVendorBlock('GHK-Cu', 'products/ghk-cu')}
      <h2>The Fountain of Youth Peptide</h2>
      <p>GHK-Cu (Glycyl-L-Histidyl-L-Lysine-Copper) is a naturally occurring copper complex. Levels of GHK drop significantly as we age, correlating with reduced tissue regeneration.</p>
      
      <h2>Collagen Synthesis</h2>
      <p>GHK-Cu has been shown to stimulate the production of collagen and elastin, tightening loose skin and reducing fine lines. It also possesses strong antioxidant and anti-inflammatory properties.</p>
      
      <h2>Hair Growth</h2>
      <p>By blocking DHT in the follicle and increasing blood flow, GHK-Cu can increase hair follicle size and arrest hair loss.</p>
    `,
    date: new Date(Date.now() - 300000000).toISOString(),
    author: "Beauty Bio Team",
    category: "Anti-Aging",
    imageUrl: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["GHK-Cu", "Skin", "Hair"],
    targetKeyword: "GHK-Cu benefits",
    seoScore: 94,
    status: 'published'
  },
  {
    id: 'ipamorelin',
    title: "Ipamorelin: The Selective Growth Hormone Secretagogue",
    excerpt: "Why Ipamorelin is considered one of the cleanest GHRPs for increasing natural growth hormone production.",
    content: `
      ${getVendorBlock('Ipamorelin', 'products/ipamorelin')}
      <h2>Introduction</h2>
      <p>Ipamorelin is a pentapeptide and a Growth Hormone Secretagogue (GHS). Unlike other GHRPs, it is highly selective, stimulating GH release without significantly increasing cortisol or prolactin.</p>
      
      <h2>Benefits</h2>
      <ul>
        <li>Improved sleep quality</li>
        <li>Increased lean muscle mass</li>
        <li>Accelerated fat loss</li>
        <li>Enhanced recovery</li>
      </ul>
      
      <h2>No Hunger Spike</h2>
      <p>Unlike GHRP-6, Ipamorelin does not induce extreme hunger (ghrelin mimicry), making it ideal for body composition goals.</p>
    `,
    date: new Date(Date.now() - 350000000).toISOString(),
    author: "Endo Research",
    category: "Hormonal",
    imageUrl: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["Ipamorelin", "HGH", "Muscle"],
    targetKeyword: "Ipamorelin cycle",
    seoScore: 90,
    status: 'published'
  },
  {
    id: 'cjc-1295',
    title: "CJC-1295 (No DAC): Sustained GH Release",
    excerpt: "Often paired with Ipamorelin, CJC-1295 amplifies the growth hormone pulse for maximum anabolic effect.",
    content: `
      ${getVendorBlock('CJC-1295', 'products/cjc-1295')}
      <h2>What is CJC-1295?</h2>
      <p>CJC-1295 is a Growth Hormone Releasing Hormone (GHRH) analog. Modified versions (Drug Affinity Complex or DAC) extend the half-life significantly, but "No DAC" is preferred for mimicking natural pulsatile secretion.</p>
      
      <h2>The CJC/Ipamorelin Stack</h2>
      <p>Combining CJC-1295 (GHRH) with Ipamorelin (GHRP) creates a synergistic effect. The GHRH amplifies the signal, while the GHRP initiates the pulse. This results in a much larger release of Growth Hormone than either peptide alone.</p>
    `,
    date: new Date(Date.now() - 400000000).toISOString(),
    author: "Performance Lab",
    category: "Hormonal",
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    tags: ["CJC-1295", "Stacking", "HGH"],
    targetKeyword: "CJC-1295 dosage",
    seoScore: 91,
    status: 'published'
  },
  {
    id: 'melanotan-2',
    title: "Melanotan II: More Than Just Tanning",
    excerpt: "Investigating the melanogenesis and aphrodisiac properties of Melanotan II.",
    content: `
      ${getVendorBlock('Melanotan II', 'products/melanotan-2')}
      <h2>Melanogenesis</h2>
      <p>Melanotan II mimics alpha-melanocyte-stimulating hormone (alpha-MSH). It stimulates the production of melanin, the pigment responsible for skin color, providing a tan without extensive UV exposure.</p>
      
      <h2>Libido Enhancement</h2>
      <p>Beyond tanning, MT-2 crosses the blood-brain barrier and has potent aphrodisiac effects in both men and women, initially investigated for treating sexual dysfunction.</p>
    `,
    date: new Date(Date.now() - 450000000).toISOString(),
    author: "Derm Research",
    category: "Lifestyle",
    imageUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["Melanotan II", "Tanning", "Libido"],
    targetKeyword: "Melanotan 2 side effects",
    seoScore: 88,
    status: 'published'
  },
  {
    id: 'tesamorelin',
    title: "Tesamorelin: Targeting Visceral Fat",
    excerpt: "The only FDA-approved peptide for lipodystrophy that specifically targets stubborn belly fat.",
    content: `
      ${getVendorBlock('Tesamorelin', 'products/tesamorelin')}
      <h2>Visceral Adipose Tissue</h2>
      <p>Tesamorelin is a GHRH analog that has shown specific efficacy in reducing visceral adipose tissue (VAT)—the dangerous fat stored around organs in the abdomen.</p>
      
      <h2>Clinical Use</h2>
      <p>Approved for HIV-associated lipodystrophy, it is widely used off-label for body recomposition. It increases IGF-1 levels significantly, promoting muscle retention while oxidizing fat.</p>
    `,
    date: new Date(Date.now() - 500000000).toISOString(),
    author: "Dr. R. Metabolism",
    category: "Metabolic",
    imageUrl: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["Tesamorelin", "Fat Loss", "Visceral Fat"],
    targetKeyword: "Tesamorelin weight loss",
    seoScore: 93,
    status: 'published'
  },
  {
    id: 'aod-9604',
    title: "AOD-9604: The Fat Burning Fragment",
    excerpt: "A fragment of the HGH molecule (177-191) designed to burn fat without the blood sugar side effects of full HGH.",
    content: `
      ${getVendorBlock('AOD-9604', 'products/aod-9604')}
      <h2>Fragment 177-191</h2>
      <p>AOD-9604 is a modified form of amino acids 177-191 of the Human Growth Hormone polypeptide. It was developed to isolate the fat-burning characteristics of HGH.</p>
      
      <h2>Lipolysis vs. Lipogenesis</h2>
      <p>Research indicates AOD-9604 stimulates lipolysis (breakdown of fat) and inhibits lipogenesis (formation of fat), particularly in the abdominal area, without affecting insulin sensitivity.</p>
    `,
    date: new Date(Date.now() - 550000000).toISOString(),
    author: "BioHack Lab",
    category: "Metabolic",
    imageUrl: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["AOD-9604", "Fat Loss", "Fragment"],
    targetKeyword: "AOD-9604 reviews",
    seoScore: 87,
    status: 'published'
  }
];

const STORAGE_KEY = 'peptide_experts_posts';

// Local Storage Helper
const getStoredPosts = (): Post[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_POSTS));
    return INITIAL_POSTS;
  }
  return JSON.parse(stored);
};

export const getAllPosts = async (): Promise<Post[]> => {
  // Simulate network delay for realism
  await new Promise(resolve => setTimeout(resolve, 400));
  return getStoredPosts().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getPostById = async (id: string): Promise<Post | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  const posts = getStoredPosts();
  return posts.find(p => p.id === id);
};

export const savePost = async (post: Post): Promise<void> => {
  const posts = getStoredPosts();
  const index = posts.findIndex(p => p.id === post.id);
  
  if (index >= 0) {
    posts[index] = post;
  } else {
    posts.unshift(post);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
};

export const deletePost = async (id: string): Promise<void> => {
  const posts = getStoredPosts();
  const filtered = posts.filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const getCategories = async (): Promise<Category[]> => {
  const posts = getStoredPosts();
  const catMap = new Map<string, number>();
  
  posts.forEach(p => {
    const count = catMap.get(p.category) || 0;
    catMap.set(p.category, count + 1);
  });

  return Array.from(catMap.entries()).map(([name, count], index) => ({
    id: `cat-${index}`,
    name,
    count
  }));
};
