// Contact details, properties, projects, services and FAQ. All 12 properties are samples.
export const SITE = { phone:'', whatsapp:'', email:'', address:'' }; // whatsapp: digits with country code, e.g. 91XXXXXXXXXX
export const PHOTO = {
  Flat:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  Villa:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
  Plot:'https://images.unsplash.com/photo-1500382017468-9049fed-7470?auto=format&fit=crop&w=1200&q=85',
  Commercial:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85',
  Farm:'https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1200&q=85'
};
export const SERVICE_PHOTO = {
  buying:'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=85',
  selling:'https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=900&q=85',
  renting:'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=85',
  legal:'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=85',
  loans:'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=85',
  management:'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=85',
  investment:'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=85',
  plots:'https://images.unsplash.com/photo-1500382017468-9049fed-7470?auto=format&fit=crop&w=900&q=85',
  commercial:'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85',
  visits:'https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&w=900&q=85'
};

export const LIST = [
 [1,'Cedar Court Residences','Flat','sale',8500000,'Rajpur Road','1,650 sq ft',3,'Unfurnished','East','A bright corner flat with two balconies and a living room that opens to the garden side.',['Covered parking','Lift and power backup','Two balconies','Security at the gate']],
 [2,'The Laurel Villa','Villa','sale',24000000,'Mussoorie Road','3,200 sq ft',4,'Semi furnished','North','An independent villa on two floors with a private lawn and a family lounge upstairs.',['Private garden','Modular kitchen','Gated community','Two-car parking']],
 [3,'Meadow Park Plot','Plot','sale',4200000,'Haridwar Road','200 sq yd',0,'Not applicable','East','A level corner plot in a developing residential pocket, ready for boundary and building work.',['Corner plot','30 ft approach road','Boundary marked','Water line nearby']],
 [4,'Parkside Apartment','Flat','rent',22000,'Station Road','1,100 sq ft',2,'Semi furnished','West','A practical two-bedroom home facing a neighbourhood park, suited to a small family.',['Near schools','Wardrobes fitted','Park facing','Two-wheeler parking']],
 [5,'Market Square Office','Commercial','rent',75000,'Paltan Bazaar','900 sq ft',0,'Bare shell','North','A first-floor office with wide road frontage for signage and steady footfall below.',['Road facing','Washroom and pantry','First floor','Visitor parking']],
 [6,'Orchard Acres','Farm','sale',12500000,'Sahastradhara Road','1.5 acres',0,'Not applicable','South','An established orchard with room for a farmhouse, subject to local land-use rules.',['Fruit trees','Water source','Motorable road','Fenced boundary']],
 [7,'Willow Lane Villa','Villa','rent',65000,'Rajpur Road','2,400 sq ft',3,'Furnished','East','A furnished villa on a quiet lane with a terrace and a small front garden.',['Terrace','Furnished','Quiet lane','Covered parking']],
 [8,'Sunrise Heights Flat','Flat','sale',4800000,'Haridwar Road','950 sq ft',2,'Unfurnished','East','A compact first home with morning light and easy access to the main road.',['Lift','Power backup','Play area','Parking']],
 [9,'High Street Shop','Commercial','sale',9500000,'Paltan Bazaar','420 sq ft',0,'Bare shell','West','A ground-floor shop on a busy stretch, for your own business or for rental income.',['Ground floor','Main road','Glass frontage','Washroom']],
 [10,'Pinewood Plot','Plot','sale',6800000,'Mussoorie Road','300 sq yd',0,'Not applicable','North','A larger residential plot with open views and built homes on either side.',['Open view','25 ft road','Built-up surroundings','Drain line']],
 [11,'Green Meadows Farm','Farm','sale',21000000,'Sahastradhara Road','3 acres',0,'Not applicable','East','Open farm land with a long road edge and a borewell point.',['Borewell','Road edge','Level land','Power line nearby']],
 [12,'Station View Office','Commercial','rent',38000,'Station Road','520 sq ft',0,'Furnished','South','A ready office with workstations and a meeting corner, a short walk from the station.',['Workstations','Meeting corner','Lift','Power backup']]
].map(([id,name,type,deal,price,place,size,bed,furnish,facing,text,points])=>({id,name,type,deal,price,place,size,bed,furnish,facing,text,points}));

export const PROJECTS=[
 {name:'Platinum Township',place:'Horawala Road',type:'Plot',status:'Flagship',text:'A plotted township with landscaped parks on Horawala Road.',points:['Residential plots', 'Landscaped parks']},
 {name:'Sangam Valley',place:'Sahastradhara Road',type:'Flat',status:'Residential',text:'A nature-focused residential address on Sahastradhara Road.',points:['Residential address', 'Green surroundings']},
 {name:'Windlas River Valley',place:'Riverside, Dehradun',type:'Flat',status:'Township',text:'A riverside township with a choice of tower homes and villas.',points:['Tower homes', 'Villas', 'Riverside setting']},
 {name:'Exentia Tatva',place:'Dehradun',type:'Flat',status:'Current project',text:'Full details will be added soon. Send an enquiry for current information.',points:[]},
 {name:'Nuvera Luxury Homes',place:'Dehradun',type:'Villa',status:'Current project',text:'Full details will be added soon. Send an enquiry for current information.',points:[]},
 {name:'Mayfair Mist',place:'Hillside Dehradun',type:'Villa',status:'Boutique hillside homes',text:'Boutique homes on a Dehradun hillside with premium amenities.',points:['Hillside setting', 'Premium amenities']}
];

export const SERVICES=[
 ['buying','Buying','A shortlist matched to your budget and locality, with guided site visits.',['Tell us your budget, locality and must-haves','Receive a shortlist','Visit sites with us','Negotiate and check documents','Register and take possession'],['Identity and address proof','PAN card','Proof of funds or loan sanction letter']],
 ['selling','Selling','Pricing advice, photography and follow-up with serious buyers.',['Share your property details','Agree an asking price','Photograph and list the property','Host visits from buyers','Complete paperwork and handover'],['Title deed','Latest property tax receipt','Approved building plan, if built']],
 ['renting','Renting','Tenant and landlord matching, with help on the rent agreement.',['Share your requirement or your property','Match tenants and homes','Visit and agree terms','Sign the rent agreement','Hand over keys with an inventory list'],['Identity and address proof','Proof of income for tenants','Ownership proof for landlords']],
 ['legal','Legal and paperwork','Title checks and registration support, coordinated with qualified professionals.',['Collect the property papers','A qualified lawyer reviews the title','Clear any gaps','Prepare the sale deed','Book and attend registration'],['Title deed and past sale deeds','Encumbrance certificate','Tax receipts']],
 ['loans','Home loans','Help comparing lenders and gathering the documents they ask for.',['Estimate your budget with the EMI calculator','Compare lenders','Submit documents','Lender values the property','Sanction and disbursal, decided by the lender'],['Identity and address proof','Salary slips or income tax returns','Bank statements']],
 ['management','Property management','Upkeep and rent collection for owners who live elsewhere.',['Inspect and record the property condition','Agree what we look after','Find and screen tenants','Collect rent and arrange repairs','Report to you regularly'],['Ownership proof','Utility bills','Owner contact and authorisation']],
 ['investment','Investment','Advice on localities and property types for long-term growth and rental income.',['Set your budget and time frame','Compare localities','Shortlist and visit','Check papers and likely rent','Buy, then review'],['Identity and address proof','PAN card','Proof of funds']],
 ['plots','Plots and land','Township plots and land, with checks before you buy.',['Choose area and size','Check approvals and land use','Verify boundaries on site','Review the title','Register'],['Title deed','Land records','Approved layout']],
 ['commercial','Commercial property','Shops, offices and mixed-use space for businesses and investors.',['Describe your business use','Shortlist spaces','Check permitted use and parking','Agree terms','Sign and hand over'],['Business registration','Identity proof','Bank statements']],
 ['visits','Site visits and tours','Planned visits around Rajpur Road, Sahastradhara Road, Mussoorie Road and growing areas.',['Tell us what you want to see','Pick a date','We plan the route','Visit together','Discuss your shortlist'],['A photo ID, as some gated sites ask for it']]
];

export const FAQS=[
 ['How do I check a project is registered?','Ask for its RERA registration number and look it up on the UKRERA website.'],
 ['Can I see several properties in one visit?','Yes. Save the ones you like and mention them in your enquiry, and we will plan a single route.'],
 ['Can you help with a home loan?','We help you compare lenders and prepare documents. The lender decides approval and terms.'],
 ['How do I list my property?','Open the Contact page and send the location, size and expected price.'],
 ['Are the listed prices final?','No. Listed prices are asking prices. Stamp duty, registration and other charges are extra.'],
 ['What should I check during a site visit?','Look at road access, water, power, drainage, light and the neighbours, and ask to see the papers.']
];

export const TESTIMONIALS = [
  {quote:'The shortlist was focused, the site visits were well planned, and every next step was explained clearly.', name:'Aarav & Meera', role:'Demo buyer · Rajpur Road'},
  {quote:'We needed a commercial space with visibility and parking. The comparison made the decision much easier.', name:'Rohan Mehta', role:'Demo investor · Sahastradhara Road'},
  {quote:'From the first call to the paperwork checklist, the process felt calm and organised.', name:'Nisha Kapoor', role:'Demo homeowner · Mussoorie Road'}
];
export const AREAS = [
  ['Rajpur Road','Established homes, premium apartments and easy access to the city.'],
  ['Sahastradhara Road','New townships, plotted communities and hillside living.'],
  ['Mussoorie Road','Quiet villas, open views and high-end residential addresses.'],
  ['Haridwar Road','Connected neighbourhoods, family homes and growing investment pockets.'],
  ['GMS Road','Convenient city living with practical residential and commercial options.'],
  ['Prem Nagar','Student-friendly rentals, family housing and long-term value.']
];

export const CATS={residential:['Residential','Residential properties','Flats and villas to live in.'],flats:['Flat','Flats','Apartments to buy or rent. Check the floor, lift, parking and monthly maintenance charge.'],villas:['Villa','Villas','Independent homes with more space. Check the plot title and the approved building plan.'],plots:['Plot','Plots','Land to build on. Check land use, road width and boundary measurements.'],commercial:['Commercial','Commercial properties','Offices and shops. Check permitted use, frontage and parking.'],farm:['Farm','Agricultural properties','Orchards and open acres. Rules on who may buy farm land differ by state, so check first.']};

export const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
export const short=n=>n>=1e7?'₹'+ +(n/1e7).toFixed(2)+' crore':n>=1e5?'₹'+ +(n/1e5).toFixed(2)+' lakh':inr(n);
export const priceOf=p=>p.deal==='rent'?inr(p.price)+' per month':short(p.price);
export const sizeOf=p=>(p.bed?p.bed+' BHK, ':'')+p.size;
