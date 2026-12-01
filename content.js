/* Edit this file when chapter officers or events change. */
const chapterRoles=[
{title:"President",name:"Bobby Strauss",since:"2026-11-29",email:"bobbys831@icloud.com",phone:"(214) 914-7714",image:"assets/leadership/bobby-strauss.jpg",description:"Sets chapter priorities, leads meetings, and represents Alpha Omicron on campus and within PIKE."},
{title:"Internal Vice President",name:"Dylan Knighten",since:"2026-11-29",email:"dylanknighten1@gmail.com",phone:"(512) 539-9649",image:"assets/official/athletics/dylan-knighten-2026.webp",description:"Coordinates internal operations, committees, standards, and the brotherhood experience."},
{title:"Secretary",name:"Sebastian Sanders",since:"2026-11-29",email:"sebsanders826@gmail.com",phone:"(713) 265-8501",image:"assets/leadership/sebastian-sanders.webp",description:"Maintains chapter records, meeting minutes, calendars, and official chapter communication."},
{title:"Treasurer",name:"Carson Elder",since:"2026-11-29",email:"celder25@icloud.com",phone:"(713) 420-9769",image:"assets/official/athletics/carson-elder-2026.webp",description:"Oversees budgeting, dues, financial planning, and responsible chapter stewardship."},
{title:"Sergeant at Arms",name:"Corbin Comiskey",since:"2026-10-14",email:"ccomiskey86@outlook.com",phone:"(713) 304-1590",image:"assets/official/athletics/corbin-comiskey.webp",description:"Supports chapter standards, meeting procedure, accountability, and an orderly chapter environment."},
{title:"Recruitment Chairman",name:"Samuel Segura",since:"2026-11-29",email:"sseg91206@gmail.com",phone:"(512) 784-3341",image:"assets/recruitment/sam-segura.jpg",description:"Leads chapter recruitment strategy and helps prospective members connect with Alpha Omicron."},
{title:"Health and Safety Officer",name:"Johannes Becker",since:"2026-08-26",email:"yoitsjohannes@gmail.com",phone:"(737) 217-6056",image:"assets/leadership/johannes-becker.jpg",description:"Coordinates health, safety, and risk-management practices for chapter activities."},
{title:"Vice President of Membership Development",name:"William Sullivan",since:"2026-11-29",email:"willgsully0@gmail.com",phone:"(832) 367-7782",image:"assets/official/athletics/will-sullivan-golf.webp",description:"Guides member education, personal development, and preparation for active chapter membership."},
{title:"External Vice President",name:"Jett Love",since:"2026-11-29",email:"jettlove00@gmail.com",phone:"(940) 597-4063",image:"assets/official/athletics/jett-love-2026.webp",description:"Leads campus relations, community outreach, public relations, and external partnerships."},
{title:"House Manager",name:"Marshall Mohun",since:"2026-11-29",email:"mpmohun@me.com",phone:"(346) 802-0377",image:"assets/official/athletics/marshall-mohun.webp",description:"Coordinates chapter-house operations, upkeep, and day-to-day residential needs."},
{title:"Alumni Relations Chairman",name:"Abram Gareis",since:"2026-11-29",email:"jagareis@icloud.com",phone:"(918) 200-4711",image:"assets/official/athletics/abram-gareis.webp",description:"Strengthens lifelong connections between undergraduate members and Alpha Omicron alumni."},
{title:"Historian\nNew Member Educator",name:"Luke Lawhon",since:"2026-11-29",email:"lukelawhon072@gmail.com",phone:"(915) 242-7725",image:"assets/leadership/luke-lawhon.jpg",description:"Preserves chapter history and photographs while guiding new members through PIKE values, expectations, and chapter traditions."},
{title:"Brotherhood Chairman",name:"Diego Herrera",since:"2026-08-24",email:"diegolax1@yahoo.com",phone:"(469) 494-9797",image:"assets/official/athletics/diego-herrera.webp",description:"Plans experiences that strengthen trust, friendship, and connection throughout the chapter."},
{title:"Brotherhood Chairman",name:"Tristan Simmons",since:"2026-08-24",email:"tristanlsimmons6@gmail.com",phone:"(469) 907-6365",description:"Plans experiences that strengthen trust, friendship, and connection throughout the chapter."},
{title:"Fundraising Chairman",name:"Ezra Suez",since:"2026-11-29",email:"ezra.suez@gmail.com",phone:"(512) 294-7472",image:"assets/official/athletics/ezra-suez-2026.webp",description:"Organizes fundraising initiatives that support chapter programs and community efforts."},
{title:"Scholarship Chairman",name:"Jake Trailer",since:"2025-11-26",email:"jaketrailer101@gmail.com",phone:"(650) 250-2160",image:"assets/official/athletics/jake-trailer-2026.webp",description:"Supports academic achievement through resources, mentoring, recognition, and accountability."},
{title:"New Member Educator",name:"Dyson Kwan",since:"2026-08-24",email:"kwan.dyson@gmail.com",phone:"(737) 990-5639",image:"assets/official/athletics/dyson-kwan-2026.webp",description:"Guides new members through chapter history, values, expectations, and the membership-development program."},
{title:"Athletics Chairman",name:"Matthew Fair",since:"2026-08-24",email:"matthew.fair@icloud.com",phone:"(512) 702-0205",image:"assets/official/athletics/matt-fair.webp",description:"Coordinates chapter athletics, intramural participation, and competitive opportunities."},
{title:"Athletics Chairman",name:"Zachary Faubion",since:"2026-11-29",email:"zach.faubion04@gmail.com",phone:"(210) 427-2880",image:"assets/leadership/zachary-faubion-president.png",description:"Coordinates chapter athletics, intramural participation, and competitive opportunities."},
{title:"Public Relations Chairman",name:"Jakob Becker",since:"2026-11-29",email:"jakob.beck204@gmail.com",phone:"(737) 217-6131",description:"Shares chapter news, achievements, events, and community involvement across public channels."},
{title:"Campus Involvement Chairman",name:"Amani Singh",since:"2026-08-26",email:"amaniesingh2007@gmail.com",phone:"(956) 927-4513",image:"assets/official/athletics/amani-singh.webp",description:"Encourages members to participate in student organizations, campus programs, and leadership opportunities."},
{title:"Webmaster",name:"Ace Dowling",since:"2026-11-30",email:"ace@verdevista.net",phone:"(646) 923-3903",image:"assets/leadership/ace-dowling.jpg",description:"Maintains the chapter website and keeps chapter information, events, and member achievements up to date."},
{title:"Social Chairman",name:"Zachary Johnson",since:"2026-11-29",email:"johnsonz85@yahoo.com",phone:"(972) 809-6610",description:"Plans responsible social programming and coordinates event logistics with campus and chapter partners."}
];
const upcomingEvents=[];

const recruitmentTeam=[
{name:"Samuel Segura",role:"Recruitment Chairman",region:"Chapter-wide · Austin",instagram:"samsegura50",phone:"512-784-3341",email:"sseg91206@gmail.com",image:"assets/recruitment/sam-segura.jpg"},
{name:"Luke Lawhon",role:"Vice President of Recruitment",region:"Chapter-wide",instagram:"luke.lawhon_",phone:"915-242-7725",image:"assets/leadership/luke-lawhon.jpg"},
{name:"Jeremiah Wilkins",role:"Vice President of Recruitment",region:"Chapter-wide",instagram:"jeremiahwilkins_",phone:"712-703-6204",image:"assets/recruitment/jeremiah-wilkins.jpg"},
{name:"Alex Melillo",role:"Vice President of Recruitment",region:"Chapter-wide",instagram:"alex.melillo",phone:"832-226-3622",image:"assets/recruitment/alex-melillo.jpg"},
{name:"Lane McCranie",role:"Recruitment Contact",region:"Dallas",instagram:"mccranielane",phone:"901-585-8756",image:"assets/recruitment/lane-mccranie-official.webp"},
{name:"Jeffrey Jordan",role:"Recruitment Contact",region:"Dallas",instagram:"jeffreyjordan._",phone:"918-629-2546",image:"assets/official/athletics/jeffrey-jordan-2026.webp"},
{name:"Ricky Mitchell",role:"Recruitment Contact",region:"San Antonio",instagram:"littlerick4",phone:"210-585-6451",image:"assets/leadership/ricky-mitchell.jpg"},
{name:"Zachary Faubion",role:"Recruitment Contact",region:"San Antonio",instagram:"zachfaub",phone:"210-427-2880",image:"assets/leadership/zachary-faubion-president.png"},
{name:"Will Sullivan",role:"Recruitment Contact",region:"Houston",instagram:"will_sully0",phone:"832-367-7782",image:"assets/official/athletics/will-sullivan-golf.webp"},
{name:"Jameer Martin",role:"Recruitment Contact",region:"Houston",instagram:"jameermartin",phone:"951-901-3801",image:"assets/official/athletics/jameer-martin-2026.webp"},
{name:"Jake Trailer",role:"Recruitment Contact",region:"Out of State",instagram:"jake_trailer",phone:"650-250-2160",image:"assets/official/athletics/jake-trailer-2026.webp"}
];

// Keep recruitment contact details aligned with the confirmed officer roster.
const officerByPhone=new Map(chapterRoles.filter(role=>role.phone).map(role=>[role.phone.replace(/\D/g,""),role]));
recruitmentTeam.forEach(person=>{
const officer=officerByPhone.get(person.phone.replace(/\D/g,""));
if(officer) person.email=officer.email;
});
