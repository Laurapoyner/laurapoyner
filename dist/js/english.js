'use strict';

// Match the Danish entries by ID so media, ordering and links stay in sync.
{
  const projects = {
    'holstebro-dragons': {
      kort: 'A club website in development. Holdsport keeps practice times up to date, and volunteers can add photos to the gallery straight from Google Drive.',
      alt: 'Holstebro Dragons homepage featuring two players in the club’s red and black uniforms',
      fag: ['Web design', 'Web development', 'Photography', 'Holdsport', 'Google Drive'],
      opgave: 'If practice moves from Tuesday to Wednesday, should a volunteer have to update the schedule twice? I wanted to save the club that extra step and make it easy to share photos from the sidelines, even for someone who’s never edited a website.',
      loesning: 'The site automatically pulls teams and practice times from Holdsport, so changes there show up on the website. The gallery works much the same way with Google Drive. A volunteer can create a folder for Sunday’s game and drop in the photos. They then appear in the gallery automatically.',
      rolle: 'I designed and built the website and took every photo on it. I also connected the site to Holdsport and Google Drive so volunteers can manage content using tools they already know.'
    },
    'west-coast-combat': {
      kort: 'I built the MMA club’s website, shot photos and video at practice and set up westcoastcombat.dk.',
      alt: 'West Coast Combat homepage with video from an MMA practice in Ringkøbing',
      fag: ['Web design', 'Web development', 'Photography', 'Video', 'Domain setup'],
      opgave: 'What happens at an MMA practice? Can I join as a beginner? I wanted visitors to have answers before they even set foot in the gym at West Coast Combat in Ringkøbing.',
      loesning: 'I gave visitors a front-row view of practice with a video on the homepage. From there they can check classes and schedules, arrange a trial session or join the club. On mobile, I placed the text below the sparring footage so it stays easy to follow.',
      rolle: 'I handled the entire website, from design and development to setting up the domain. I also took the photos, filmed practice and edited the videos.',
      linktekst: 'Visit West Coast Combat',
      henvisning: 'See a photo from practice'
    },
    'copenhagen-bowl': {
      kort: 'From the first Google search to team registration, live scores and streams.',
      alt: 'Copenhagen Bowl 2027 homepage with team registration and a link to the tournament’s YouTube channel',
      fag: ['Web development', 'SEO', 'Team registration', 'SportApp API'],
      opgave: 'Before teams decide to travel to Copenhagen, they need to find the tournament, pick the right division and check the rules. Once they’re ready, signing up should be easy.',
      loesning: 'I worked on search engine optimization so teams can find Copenhagen Bowl when they search for flag football tournaments. The homepage puts the dates, venue and registration link together. During the tournament, players and fans can check schedules, live scores and standings through the SportApp API or watch selected games live.',
      rolle: 'I develop and run the website, manage SEO and maintain the SportApp integration. I share responsibility for social media with other volunteers.',
      linktekst: 'Visit Copenhagen Bowl',
      henvisning: 'See examples from Instagram'
    },
    huset: {
      kort: 'I redesigned HUSET’s website so visitors can choose between the two stores right on the homepage.',
      alt: 'HUSET’s new homepage with a coastal headline, waves and links to HUSET and Husets Outlet',
      fag: ['Redesign', 'Web development', 'Three languages'],
      opgave: 'As a former co-owner of HUSET, I know the questions we often heard in the store. Which brands do you carry? Where’s your outlet?',
      loesning: 'I gave HUSET and Husets Outlet their own buttons on the homepage. Visitors can see which brands each store carries and get directions. The waves in the background and the headline “Dressed for the West Coast” give visitors a taste of Hvide Sande before they arrive.',
      rolle: 'I designed and developed the site, set it up on the store’s domain and adapted it for both desktop and mobile. The site is available in Danish, German and English.',
      linktekst: 'Visit HUSET'
    },
    lageranalyse: {
      titel: 'Sales & inventory',
      kort: 'What should we reorder? I combined data from the point-of-sale API with sales and inventory figures from previous seasons.',
      salg: 'Compare revenue, units sold and gross profit with the same period last year, broken down by store, brand and product category.',
      lager: 'Check the age of the stock, how much capital it ties up and what percentage has sold over 3, 6 or 12 months.',
      fag: ['API integration', 'Data analysis', 'Purchasing'],
      opgave: 'When HUSET switched point-of-sale systems, comparing sales with previous seasons became difficult. Before we placed our next orders, we needed to see what sold well and where we’d bought too much.',
      loesning: 'The tool automatically pulls sales and inventory data from the new system’s API and combines it with historical data. A buyer can drill down from a brand to a single style and see whether to reorder a black sweater in every size or just in medium.',
      rolle: 'I built the integration and both views. I made sure the inventory view included products with no sales. They’re easy to overlook if you only look at what went through the register.',
      henvisning: 'See how sales turn into a pick list'
    },
    opfyldning: {
      titel: 'From sales to restocking',
      kort: 'A digital pick list for moving items from the stockroom to the shop floor.',
      alt: 'HUSET’s mobile pick list showing daily progress, product photo, color, size and quantity',
      fag: ['REST API', 'Automation', 'Mobile design'],
      opgave: 'When the last sweater in a particular size sells, someone needs to bring another one out from the stockroom. On a busy day, that’s easy to miss.',
      loesning: 'The tool pulls the day’s sales from the point-of-sale API. Staff can choose a department on their phones, see a product photo and find the right size and color. They check off each item as they go.',
      rolle: 'I built the integration and the mobile pick list. I also made it easy to see what’s left to pick and which products need a stock check because the system shows zero units.',
    },
    flagtraening: {
      titel: 'Flag football practice planner',
      kort: 'A mobile-friendly web app that helps new players and coaches find drills and plan their first practice.',
      alt: 'Flag football practice planner homepage with game footage and shortcuts to drills and practice plans',
      fag: ['JavaScript', 'Database', 'Mobile UX', 'QR codes'],
      opgave: 'Lots of people want to try flag football, but getting started with a new sport on your own can be tricky. Which drills should you start with, and how do you put them together into a full practice?',
      loesning: 'The drill library lets players and coaches browse offensive and defensive drills and filter them by the number of players taking part. They can also create their own drills, save them in a database and reuse them across practice plans.',
      rolle: 'I drew on my experience as a player to build a web app that’s easy to use on a phone. On the field, players and coaches can watch clips with timestamps, keep track of time and share the practice plan via a QR code. The app is still in development.'
    }
  };

  const work = {
    talentcamp: {
      titel: 'From beginner to the national team',
      kort: 'I filmed and edited a reel about my own journey to the women’s national flag football team.',
      film: [['From beginner to the national team', 'Laura smiling in her red national team jersey']],
      fag: ['Filming', 'Video editing', 'Instagram Reels'],
      opgave: 'How do you get someone to come to an open national team practice for a sport they’ve never tried?',
      loesning: 'I shared how skeptical I was the first time someone suggested I try flag football. I cut between my story and clips from practices and games so new players could see what to expect.',
      rolle: 'I came up with the idea, filmed and edited the reel and appeared in it myself. I also created graphics and subtitles and wrote the post in Danish and English.'
    },
    'em-paris': {
      titel: 'European Flag Football Championships · Paris 2025',
      kort: 'I managed social media coverage for Denmark’s women’s and men’s teams at the European Championships in Paris.',
      alt: 'Game preview · Denmark vs. Poland',
      serie: ['Player profile · Agnete Kiørboe', 'Final score · Denmark beat Poland 32–28', 'Denmark’s tournament roster', 'Group stage schedule', 'After the tournament · Head coach Lars Abrahamsen shares his highlight'],
      fag: ['Canva', 'Event coverage', 'Graphic design'],
      opgave: 'Fans following from home needed to know who made the team, when Denmark was playing and how the games went.',
      loesning: 'Before the tournament, I designed Canva templates for game previews and results. Right on the sideline, I could transfer a photo I’d taken during the game to my phone, drop it into the template and add the score. That way, I could post the result just after the final whistle without needing my laptop.',
      rolle: 'I managed Denmark’s social media coverage. I introduced the players and squads, then posted a preview and a result for every game the women’s and men’s teams played. After the tournament, I shared the head coach’s answers to three questions in a carousel. Here are some of my posts about the women’s team, including their game against Poland.'
    },
    'huset-annoncer': {
      titel: 'Digital advertising for HUSET',
      kort: 'Two examples of my ads for HUSET Hvide Sande, featuring live shopping and fall jackets.',
      alt: 'Live shopping', serie: ['Fall jackets'],
      opgave: 'How could we introduce customers to our new jackets on Facebook and help them find the jackets in our online shop when searching on Google?',
      rolle: 'As a co-owner of HUSET Hvide Sande, I managed advertising on Facebook and Google. I created campaigns and adjusted them over time. Here are two examples of ads I made, one for live shopping and one for fall jackets.',
      loesning: 'I used Facebook videos and carousels to showcase fall jackets and bring customers to the shop. I also ran sales campaigns, retargeted previous visitors and promoted Reels and live shopping events.',
      google: 'I ran search ads for the store’s name and worked with Google Shopping and Performance Max. I organized campaigns by brand and product category.',
      analytics: 'I use Google Analytics 4 to see how customers find the store and where they drop out of the buying process.',
      soegeeksempel: {titel:'Women’s fall jackets | HUSET Hvide Sande', beskrivelse:'Explore the season’s jackets at HUSET, from lightweight layers to warm styles for colder days.'},
      henvisning: 'See how we ran live shopping events'
    },
    'rookie-day': {
      kort: 'Can I come on my own? Do I need experience? I filmed, edited and published four Rookie Day videos for Flag Football Danmark.',
      film: [
        ['You don’t need to know anyone', 'A player jumps and catches the ball with both hands'],
        ['No experience needed', 'A player in a white Tigers jersey talks about flag football'],
        ['How the game works', 'Aerial view of players moving across a flag football field'],
        ['Community and mixed teams', 'A player runs with the ball past two opponents in red']
      ],
      fag: ['Filming', 'Video editing', 'Publishing'],
      opgave: 'Showing up for your first practice can be intimidating, especially on your own. For Rookie Day, we wanted new players to know who they’d meet and what would happen on the field.',
      loesning: 'I combined players’ stories with footage from the field. The first two videos cover starting without experience or knowing anyone. The next two explain how the game works and what it’s like to play on a mixed team.',
      rolle: 'I filmed and edited all four videos and published them on Flag Football Danmark’s social media channels.'
    },
    segway: {
      kort: 'I designed business cards and thank-you cards in three languages. The thank-you cards take guests straight to Tripadvisor to review their tour.',
      alt: 'Guided Segway tours in Danish',
      serie: ['Thank-you card in Danish', 'Guided Segway tours in German', 'Thank-you card in German', 'Guided Segway tours in English', 'Thank-you card in English'],
      fag: ['Layout', 'Image editing', 'QR codes'],
      opgave: 'The owner of Segway Hvide Sande wanted to encourage more guests to review their tours on Tripadvisor. Guests also needed to know where they could ride, how long the tours lasted and which languages the guide spoke.',
      loesning: 'I designed a thank-you card with a QR code that takes guests straight to Tripadvisor after their tour. On the business card, I used a wave to separate the beach photo from the tour details and kept the icons consistent across all three languages.',
      rolle: 'I designed the layout, composed the images and created all six versions in Danish, German and English.'
    },
    'dragons-proevetraening': {
      titel: 'Free trial practice with Holstebro Dragons',
      kort: 'I filmed the youth players on my iPhone and used the video in an ad inviting new players to practice.',
      film: [['Become a Dragon', 'A youth player in a gray Dragons jersey gets ready for the snap']],
      serie: ['Facebook feed', 'Instagram'],
      fag: ['Meta Ads Manager', 'Video', 'Recruitment'],
      opgave: 'What does an American football practice look like? We wanted kids and teens to see for themselves before signing up for a free session with Holstebro Dragons.',
      loesning: 'The video opens with a player holding the ball right in front of the camera, then follows the team through drills. The Facebook and Instagram ads led directly to registration.',
      rolle: 'I filmed practice on my iPhone, edited the video and set up the ad in Meta Ads Manager.',
      henvisning: 'See examples of the graphics'
    },
    'aarhus-tigers': {
      kort: 'A selection of my game day, results and recruitment posts for Aarhus Tigers.',
      alt: 'Game week · Opponents and game times in Odense',
      serie: ['Roster · April 11', 'Results from two games', 'Players wanted for Copenhagen Bowl'],
      fag: ['Canva', 'Sports graphics', 'Recruitment'],
      opgave: 'Who’s playing, where are we heading and how did we do? Those questions come up every time Aarhus Tigers take the field.',
      loesning: 'I designed templates in the club’s signature green so I could update the photos, opponents, game times and roster for each game. Afterwards, I used a separate template that put the scores front and center.',
      rolle: 'I designed the templates in Canva. The examples here include game day posts and a call for extra players for Copenhagen Bowl.'
    },
    'copenhagen-bowl': {
      kort: 'Instagram graphics for international teams at Copenhagen Bowl 2026.',
      alt: 'Divisions · Women and Co-ed',
      serie: ['Teams in the Elite division', 'Competitive · Groups A to D'],
      fag: ['Canva', 'Instagram', 'Graphic design'],
      opgave: 'With 110 teams at Copenhagen Bowl, players needed a quick way to find their own team and see who they were up against.',
      loesning: 'I created templates for team lists and groups that I could reuse across divisions. Flags show where the teams come from, and each group has its own box so it’s easy to read on a phone.',
      rolle: 'I share responsibility for the tournament’s social media with other volunteers. Here are some of the graphics I designed for team announcements and group draws.',
      henvisning: 'See the website and SportApp integration'
    },
    herrelandsholdet: {
      titel: 'Men’s national flag football team', forside: 'Behind the team',
      kort: 'Four short videos about coaching, physical testing and playing defense on the national team.',
      film: [
        ['Meet the head coach', 'The head coach in a black national team jersey'],
        ['Physical testing', 'Player number 28 sprints toward the camera'],
        ['Speed and changes of direction', 'Sports physiologist Daniel Karkov from Team Danmark'],
        ['Playing safety', 'Benjamin Boraghi in a red national team jersey']
      ],
      fag: ['Interviews', 'Video editing', 'Subtitles'],
      opgave: 'We wanted fans to see how the men’s national flag football team trains. What does the head coach focus on? What do they test on the field? How does a player see his role on the team?',
      loesning: 'I combined practice footage with interviews with the head coach, a sports physiologist from Team Danmark and a player. As they talk about speed and changes of direction, viewers see the players doing the drills.',
      rolle: 'This was my first video editing project. Editing these four videos taught me how much sound matters in an interview. I’ve since invested in microphones for my recordings.'
    },
    'holstebro-dragons': {
      kort: 'Game previews, awards and club news in the Dragons’ red and black.',
      alt: 'Game day in Holstebro · Dragons vs. Herlev Rebels',
      serie: ['Dragons and Razorbacks partnership in 2025', 'Funding for new lights from the Municipality of Holstebro', 'Senior offensive player of the year · Lasse Paibjerg', 'The club is looking for a social media manager'],
      fag: ['Graphic design', 'Club communications', 'Social media'],
      opgave: 'How do you make a post about new floodlights and a game preview look like they come from the same club?',
      loesning: 'I designed templates featuring red panels, bold white lettering and the club’s dragon. I could swap out player photos and game details for each matchup. I used the same design elements for club news, including the post about the new lights.',
      rolle: 'I managed Holstebro Dragons’ social media. Here’s a selection of my graphics for games, player awards and recruitment.',
      henvisning: 'Watch the youth team video ad'
    },
    'stuttgart-scorpions': {
      kort: 'Three examples of my English-language posts for the women’s flag football team in Stuttgart.',
      alt: 'Join the Team · An invitation to new players',
      serie: ['Signed · Freja Overby joins as quarterback', 'National Team · Carla Törner and Anne Streil on the German national team'],
      fag: ['Graphic design', 'Image composition', 'Recruitment'],
      opgave: 'The club wanted to invite new players to join and introduce the women already representing the team.',
      loesning: 'For “Join the Team”, I arranged six players in motion around the invitation. Freja Overby’s name takes center stage in her signing announcement. In the third post, the colors of the German flag connect the two national team players.',
      rolle: 'I designed all three posts for the Stuttgart Scorpions women’s team using player cutouts, typography and the club’s colors.'
    },
    'huset-live': {
      titel: 'Live shopping at HUSET',
      kort: 'I hosted Facebook Live shopping events and managed the technical setup in Sprii and Shopify.',
      alt: 'Laura presents clothing on Facebook Live. The comments beside a denim skirt include HUSET’s reply about a sold-out top and two viewers asking for a goodie bag.',
      fag: ['Facebook Live', 'Hosting', 'Sprii', 'Shopify'],
      opgave: 'How does the top fit? Which size should I choose? We wanted customers at home to see the clothes in motion and ask the same questions they’d ask in the store.',
      loesning: 'I showed the clothes on Facebook Live and answered questions as we went. Customers could order the denim skirt pictured here by commenting “ja tak 177” and their size. After the stream, we posted a story explaining how to order from the replay.',
      rolle: 'As a co-owner of HUSET Hvide Sande, I hosted the broadcasts, managed advertising and connected Sprii to our Shopify store. Later, I built a filter in our analytics tool to compare live shopping sales with other online sales.',
      henvisning: 'Explore the sales and inventory analysis'
    }
  };

  const photos = {
    razorbacks: 'A Razorbacks player leaps over a tackle against the Tigers',
    spillerportraet: 'A flag football player in a yellow jersey holding a football under her arm',
    strandloeb: 'A white dog running at full speed along the shore',
    sparring: 'Two fighters practicing kicks and blocks on the mat',
    smil: 'A smile over the shoulder in the light from a window',
    flag: 'A player raises the ball as a defender reaches for the flag',
    'spidey-squad': 'A smiling player with braids in a black Spidey Squad sweatshirt in the sunshine',
    klitter: 'Two children and a dog backlit in the dunes',
    raptors: 'A quarterback in a Santa hat getting ready to throw',
    kram: 'A close hug against a dark background',
    'hvalp-i-graes': 'A white puppy standing in the grass with its ears up',
    haekloeb: 'A runner in pink clearing a hurdle',
    fokus: 'A moment of focus during a break in martial arts practice',
    strandtur: 'Two children and a dog by the sea with wind turbines in the distance',
    lyseroed: 'A smiling girl in a pink shirt resting her hand on her cheek against a black background',
    forsvar: 'A defender jumps to block a pass',
    hvalp: 'A puppy resting in the evening sun with a ball behind it'
  };
  const labels = {
    Hjemmesider:'Websites', Webapps:'Web apps', Systemer:'Internal tools',
    SoMe:'Social media', 'Grafisk design':'Graphic design', Annoncering:'Advertising',
    Sport:'Sports', 'Portræt':'Portraits', Dyr:'Animals'
  };
  const category = key => labels[key] || key;
  function translate(items, copy) {
    for (const item of items) {
      const {film, serie, ...fields} = copy[item.id] || {};
      Object.assign(item, fields);
      item.kategori = category(item.kategori);
      if (item.ogsaa) item.ogsaa = item.ogsaa.map(category);
      if (film) item.film.forEach((clip,i) => {
        if (film[i]) [clip.titel, clip.alt] = film[i];
      });
      if (serie) item.serie.forEach((image,i) => {
        if (serie[i]) image[1] = serie[i];
      });
      if (item.relateret) item.relateret = item.relateret.replace('projekter','websites').replace('some-cases','social-media');
    }
  }
  translate(projekter, projects);
  translate(cases, work);
  for (const photo of fotos) {
    photo.kategori = category(photo.kategori);
    photo.alt = photos[photo.id] || photo.alt;
  }
}
