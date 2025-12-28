import React, { useState } from 'react';

const VanishingLadyArchive = () => {
  const [activeSection, setActiveSection] = useState('legend');

  const sections = {
    legend: {
      title: 'The Urban Legend',
      icon: '🌫️'
    },
    films: {
      title: 'Films',
      icon: '🎬'
    },
    books: {
      title: 'Books',
      icon: '📚'
    },
    doyle: {
      title: 'Conan Doyle',
      icon: '🔍'
    },
    television: {
      title: 'Television',
      icon: '📺'
    },
    adjacent: {
      title: 'Adjacent Works',
      icon: '🔗'
    }
  };

  const legend = {
    title: "The Vanishing Hotel Room",
    aliases: ["The Vanishing Lady", "A Mystery of the Paris Exposition"],
    description: `A traveler arrives at a hotel or location with a companion. The companion disappears or falls ill. When the protagonist returns or seeks help, all evidence of the companion has vanished — the room is gone or redecorated, staff and witnesses insist the companion never existed, and the protagonist is made to question their own sanity.`,
    origin: `The legend is typically set during the Paris Exposition of 1889 (or sometimes 1867 or 1900). A mother and daughter arrive at a Paris hotel; the mother falls ill, and the daughter is sent across the city for medicine. When she returns hours later, the room has been completely redecorated, everyone denies her mother ever existed, and the daughter is treated as delusional.`,
    firstPublished: `The first known published version appeared in The Philadelphia Inquirer on November 14, 1897, written by Nancy Vincent McClelland as "A Mystery of the Paris Exposition." It next appeared in the Detroit Free Press in 1898 as "Porch Tales: The Disappearance of Mrs. Kneeb."`,
    explanation: `In most fictional versions, the disappearance is eventually explained: the companion had contracted plague or another contagious disease, and authorities covered up their existence to prevent panic during the Exposition. The real origin of the legend remains murky, which adds to its enduring power.`
  };

  const films = [
    {
      title: "The Lady Vanishes",
      year: 1938,
      director: "Alfred Hitchcock",
      description: "Iris Henderson meets elderly Miss Froy on a train through Nazi-era Europe. After Iris is knocked unconscious, Miss Froy vanishes — and every passenger denies she ever existed. A classic of paranoid cinema.",
      note: "Based on Ethel Lina White's novel 'The Wheel Spins' (1936). Remade in 1979 and 2013.",
      core: true
    },
    {
      title: "So Long at the Fair",
      year: 1950,
      director: "Terence Fisher & Antony Darnborough",
      cast: "Jean Simmons, Dirk Bogarde, David Tomlinson",
      description: "Vicky and her brother Johnny arrive in Paris for the 1889 Exposition. After one night, Johnny has vanished — along with his hotel room. No one remembers him. A sympathetic artist helps Vicky uncover the truth.",
      note: "Based on Anthony Thorne's 1947 novel. Perhaps the most faithful and atmospheric adaptation of the Paris legend.",
      core: true
    },
    {
      title: "Flightplan",
      year: 2005,
      director: "Robert Schwentke",
      cast: "Jodie Foster, Peter Sarsgaard",
      description: "A bereaved aviation engineer boards a massive airplane with her young daughter. She falls asleep; when she wakes, her daughter is gone, and the crew insists no child was ever on board.",
      note: "A modern update transposing the legend to post-9/11 anxieties.",
      core: true
    },
    {
      title: "Bunny Lake Is Missing",
      year: 1965,
      director: "Otto Preminger",
      cast: "Keir Dullea, Carol Lynley, Laurence Olivier",
      description: "A mother reports her daughter missing from nursery school, but there's no record of the child — no one remembers seeing her, and police begin to suspect the child never existed.",
      note: "One of the closest relatives to the vanishing lady structure."
    },
    {
      title: "The Forgotten",
      year: 2004,
      director: "Joseph Ruben",
      cast: "Julianne Moore, Dominic West",
      description: "A grieving mother is told her son never existed — that he was a delusion born of trauma. But she refuses to accept it, and discovers a terrifying conspiracy.",
      note: "Adds a science fiction element to the vanishing person premise."
    },
    {
      title: "Breakdown",
      year: 1997,
      director: "Jonathan Mostow",
      cast: "Kurt Russell, J.T. Walsh, Kathleen Quinlan",
      description: "After their car breaks down in the desert, a man's wife accepts a ride from a trucker. When the husband tracks down the trucker, the man denies ever seeing her.",
      note: "A taut thriller that transposes the paranoia to the American Southwest."
    },
    {
      title: "Frantic",
      year: 1988,
      director: "Roman Polanski",
      cast: "Harrison Ford, Betty Buckley, Emmanuelle Seigner",
      description: "An American doctor arrives in Paris with his wife. He takes a shower; when he emerges, she has vanished from their hotel room without a trace.",
      note: "Not quite 'she never existed,' but deeply in the paranoid-disappearance-in-a-foreign-city tradition."
    },
    {
      title: "The Changeling",
      year: 2008,
      director: "Clint Eastwood",
      cast: "Angelina Jolie, John Malkovich",
      description: "A mother's son disappears. Months later, police return a boy to her — but it's not her son. When she protests, authorities insist she's delusional and have her committed.",
      note: "Based on a true story. The institutional denial makes this a cousin to the vanishing lady."
    },
    {
      title: "Verwehte Spuren",
      year: 1938,
      director: "Veit Harlan",
      description: "A German adaptation set during the 1867 Paris World Exhibition. Mother and daughter arrive; mother disappears and everyone denies her existence.",
      note: "One of the earlier film adaptations of the legend."
    },
    {
      title: "The Midnight Warning",
      year: 1932,
      director: "Spencer Gordon Bennet",
      description: "An early talkie version of the vanishing person legend — guests at a hotel witness a man literally disappear into thin air.",
      note: "Loosely connected to the legend, with investigators trying to solve the mystery."
    },
    {
      title: "Unheimliche Geschichten (Uncanny Tales)",
      year: "1919 (remade 1932)",
      director: "Richard Oswald",
      cast: "Conrad Veidt (1919 version)",
      description: "A German silent anthology film. One segment, 'The Apparition,' adapts the vanishing lady legend.",
      note: "Features the legendary Conrad Veidt. One of the earliest known film adaptations."
    },
    {
      title: "The Vanishing (Spoorloos)",
      year: "1988 (Dutch); 1993 (US remake)",
      director: "George Sluizer",
      description: "A man's girlfriend vanishes at a rest stop. Years later, her abductor contacts him with an offer: learn what happened to her.",
      note: "The mystery is 'what happened,' not 'did she exist' — but deeply related in its exploration of disappearance and obsession."
    }
  ];

  const books = [
    {
      title: "The Wheel Spins",
      author: "Ethel Lina White",
      year: 1936,
      description: "The source novel for Hitchcock's 'The Lady Vanishes.' Iris Doyle takes a train through Europe and befriends elderly Miss Froy — who then vanishes, with all passengers denying her existence.",
      note: "The definitive literary version of the trope on a train."
    },
    {
      title: "The End of Her Honeymoon",
      author: "Marie Belloc Lowndes",
      year: 1913,
      description: "Newlyweds arrive in Paris during the Exhibition. They take separate rooms due to overcrowding. In the morning, the husband has vanished, and the hotel owners insist the bride arrived alone.",
      note: "One of the earliest novel-length treatments. Lowndes also wrote 'The Lodger,' adapted by Hitchcock."
    },
    {
      title: "So Long at the Fair",
      author: "Anthony Thorne",
      year: 1947,
      description: "The novel that became the 1950 film. Brother and sister at the Paris Exposition; brother vanishes along with his hotel room.",
      note: "A direct novelization of the urban legend."
    },
    {
      title: "A Woman in Cabin 10",
      author: "Ruth Ware",
      year: 2016,
      description: "A journalist on a luxury cruise witnesses a woman thrown overboard. But the cabin was supposedly empty, and no one is missing from the passenger list.",
      note: "A modern bestseller that updates the trope for contemporary readers."
    },
    {
      title: "The Woman in the Window",
      author: "A.J. Finn",
      year: 2018,
      description: "An agoraphobic woman witnesses a crime in a neighbor's apartment. The neighbor denies anything happened — and insists the woman the protagonist saw doesn't exist.",
      note: "A controversial bestseller (due to authorship issues) that plays with unreliable narration and the vanishing witness."
    },
    {
      title: "Disappearing Act",
      author: "Richard Matheson",
      year: 1953,
      description: "A short story in which a man's mistress vanishes from existence. Then his friends. Then everyone he knows. Then him.",
      note: "Adapted as the Twilight Zone episode 'And When the Sky Was Opened.' Pure existential horror."
    },
    {
      title: "Scary Stories to Tell in the Dark",
      author: "Alvin Schwartz",
      year: 1981,
      description: "Contains a retelling of the Paris legend called 'Maybe You Will Remember.'",
      note: "Introduced generations of children to the vanishing lady."
    },
    {
      title: "Gone Girl",
      author: "Gillian Flynn",
      year: 2012,
      description: "A wife vanishes, and her husband becomes the prime suspect. But what really happened subverts all expectations.",
      note: "Adjacent — plays with disappearance, unreliable reality, and gaslighting, though differently structured."
    },
    {
      title: "Before I Go to Sleep",
      author: "S.J. Watson",
      year: 2011,
      description: "A woman wakes each day with no memory. Her husband tells her who she is — but is he telling the truth?",
      note: "Memory/reality manipulation thriller in the extended family."
    }
  ];

  const television = [
    {
      title: "Into Thin Air",
      series: "Alfred Hitchcock Presents",
      year: 1955,
      description: "A young woman (played by Patricia Hitchcock, Alfred's daughter) checks into a Paris hotel with her ill mother. Sent to fetch medicine, she returns to find her mother gone, the room vanished, and everyone denying they ever arrived together.",
      note: "Hitchcock introduces the episode by noting this is a classic tale that's been borrowed many times — 'quite profitably, too.'",
      core: true
    },
    {
      title: "And When the Sky Was Opened",
      series: "The Twilight Zone",
      year: 1959,
      description: "Three astronauts return from the first manned spaceflight. One by one, they vanish from existence — photos change, headlines rewrite themselves, no one remembers them. Based on Richard Matheson's 'Disappearing Act.'",
      note: "One of the most chilling Twilight Zone episodes. Features Rod Taylor."
    },
    {
      title: "Person or Persons Unknown",
      series: "The Twilight Zone",
      year: 1962,
      description: "David Gurney wakes up to discover his wife doesn't recognize him. Neither does anyone else. All documentation of his existence has been erased.",
      note: "The inverse of the vanishing lady — the protagonist becomes the one who 'never existed.'"
    },
    {
      title: "The Disappearance",
      series: "The Big Valley",
      year: 1967,
      description: "Another direct adaptation of the Paris hotel legend.",
      note: "Shows how durable the story remained through mid-century television."
    },
    {
      title: "Beyond Belief (FOX)",
      year: 2002,
      description: "Dramatized the vanishing hotel room legend as a 'true story.'",
      note: "The legend continues to be presented as possibly real."
    }
  ];

  const doyle = [
    {
      title: "A Case of Identity",
      year: 1891,
      type: "Sherlock Holmes Short Story",
      description: "Miss Mary Sutherland's fiancé Hosmer Angel vanishes on their wedding day. He stepped into a cab — and the cab arrived at the church empty. Holmes deduces that Angel disappeared 'by the old trick of stepping in at one door of a four-wheeler, and out at the other.'",
      note: "The kicker: Hosmer Angel never existed. He was the stepfather in disguise, ensuring Mary would remain faithful to a phantom and never marry. A vanishing AND a fabricated identity.",
      core: true
    },
    {
      title: "The Adventure of the Noble Bachelor",
      year: 1892,
      type: "Sherlock Holmes Short Story",
      description: "Lord St. Simon's American bride Hatty Doran vanishes from their wedding reception. Her wedding dress is found floating in the Serpentine. Holmes quickly deduces she recognized her first husband (thought dead) in the church and slipped away.",
      note: "Not quite 'she never existed,' but a vanishing bride whose disappearance baffles everyone but Holmes."
    },
    {
      title: "The Story of the Man with the Watches",
      year: 1898,
      type: "Non-Holmes Short Story",
      description: "Three passengers board a train: a man, a woman in a veil, and a bearded man with a cigar. When the train reaches Rugby, all three have vanished. In their place is a dead young man shot through the heart, with six gold watches on him. No one knows how he got there.",
      note: "Features an unnamed 'amateur reasoner of some celebrity' who offers a solution — widely believed to be a veiled reference to Holmes, written during Holmes's 'death.'"
    },
    {
      title: "The Story of the Lost Special",
      year: 1898,
      type: "Non-Holmes Short Story",
      description: "An entire privately hired train vanishes between stations on its journey from Liverpool to London. It passes Kenyon Junction but never arrives at Barton Moss. The train, its passengers, and crew have simply ceased to exist.",
      note: "A companion piece to 'The Man with the Watches.' Another unnamed reasoner offers theories. The ultimate vanishing — not a person, but a whole train."
    },
    {
      title: "The Yellow Face (Norbury)",
      year: 1893,
      type: "Sherlock Holmes Short Story",
      description: "Grant Munro suspects his wife is hiding something in the cottage next door. He sees a strange, inhuman yellow face at the window. The truth involves concealment and a secret the wife desperately wants hidden.",
      note: "Adjacent rather than core — no one vanishes or is denied. But it shares the paranoid atmosphere of 'everyone is lying to you about what's real.' Holmes famously gets this one wrong."
    }
  ];

  const adjacent = [
    {
      title: "Gaslight",
      year: 1944,
      type: "Film",
      description: "A husband systematically manipulates his wife into believing she's losing her mind — dimming the lights, hiding objects, denying reality.",
      note: "The ur-text of 'making someone doubt their reality.' Gave us the term 'gaslighting.' Different structure, same family of psychological horror."
    },
    {
      title: "Rear Window",
      year: 1954,
      type: "Film",
      director: "Alfred Hitchcock",
      description: "A photographer witnesses what he believes is a murder across the courtyard. No one believes him.",
      note: "The 'I saw something no one believes' cousin of the vanishing lady."
    },
    {
      title: "Manhattan Murder Mystery",
      year: 1993,
      type: "Film",
      director: "Woody Allen",
      description: "A woman becomes convinced her neighbor murdered his wife. Her husband thinks she's imagining things.",
      note: "Comedy version of Rear Window's structure — the unreliable witness who might be right."
    },
    {
      title: "Vertigo",
      year: 1958,
      type: "Film",
      director: "Alfred Hitchcock",
      description: "A detective becomes obsessed with a woman who may not be who she seems — or may not exist at all in the way he believes.",
      note: "Identity deception, psychological manipulation, reality dissolution. Deep in the extended family."
    },
    {
      title: "Charade",
      year: 1963,
      type: "Film",
      director: "Stanley Donen",
      description: "A widow discovers her husband had multiple identities and hidden money. Everyone around her may be lying about who they are.",
      note: "Identity instability rather than person-vanishing, but shares the paranoid uncertainty."
    },
    {
      title: "The Net",
      year: 1995,
      type: "Film",
      description: "A woman's identity is systematically erased and replaced. She exists, but all proof of who she is has been deleted.",
      note: "Identity erasure rather than companion erasure — a digital-age variation."
    },
    {
      title: "Detour",
      year: 1945,
      type: "Film",
      director: "Edgar G. Ulmer",
      description: "A hitchhiker gets a ride from a man who suddenly dies. Panicked, he assumes the dead man's identity, certain no one will believe the death was accidental.",
      note: "Not vanishing-lady structure, but shares the paranoid dread of not being believed about something real."
    }
  ];

  const renderLegend = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-900/30 to-indigo-900/30 rounded-xl p-6 border border-purple-500/20">
        <h3 className="text-2xl font-serif text-purple-200 mb-2">{legend.title}</h3>
        <p className="text-purple-300/70 text-sm mb-4">Also known as: {legend.aliases.join(', ')}</p>
        <p className="text-gray-300 leading-relaxed">{legend.description}</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-gray-800/50 rounded-lg p-5 border border-gray-700/50">
          <h4 className="text-lg font-medium text-amber-300 mb-3">The Classic Story</h4>
          <p className="text-gray-400 text-sm leading-relaxed">{legend.origin}</p>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-5 border border-gray-700/50">
          <h4 className="text-lg font-medium text-amber-300 mb-3">First Publication</h4>
          <p className="text-gray-400 text-sm leading-relaxed">{legend.firstPublished}</p>
        </div>
      </div>
      
      <div className="bg-gray-800/30 rounded-lg p-5 border border-gray-700/30">
        <h4 className="text-lg font-medium text-gray-300 mb-3">The Usual Explanation</h4>
        <p className="text-gray-400 text-sm leading-relaxed">{legend.explanation}</p>
      </div>
    </div>
  );

  const renderFilms = () => (
    <div className="space-y-4">
      {films.map((film, i) => (
        <div 
          key={i} 
          className={`rounded-lg p-5 border ${
            film.core 
              ? 'bg-gradient-to-r from-amber-900/20 to-orange-900/20 border-amber-500/30' 
              : 'bg-gray-800/40 border-gray-700/40'
          }`}
        >
          <div className="flex flex-wrap items-baseline gap-2 mb-2">
            <h4 className="text-lg font-medium text-white">{film.title}</h4>
            <span className="text-amber-400/80 text-sm">({film.year})</span>
            {film.core && <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded">Core Example</span>}
          </div>
          {film.director && <p className="text-gray-500 text-sm mb-1">Dir: {film.director}</p>}
          {film.cast && <p className="text-gray-500 text-sm mb-2">{film.cast}</p>}
          <p className="text-gray-300 text-sm leading-relaxed mb-2">{film.description}</p>
          {film.note && <p className="text-purple-300/70 text-xs italic">{film.note}</p>}
        </div>
      ))}
    </div>
  );

  const renderBooks = () => (
    <div className="space-y-4">
      {books.map((book, i) => (
        <div key={i} className="bg-gray-800/40 rounded-lg p-5 border border-gray-700/40">
          <div className="flex flex-wrap items-baseline gap-2 mb-2">
            <h4 className="text-lg font-medium text-white">"{book.title}"</h4>
            <span className="text-amber-400/80 text-sm">({book.year})</span>
          </div>
          <p className="text-gray-500 text-sm mb-2">by {book.author}</p>
          <p className="text-gray-300 text-sm leading-relaxed mb-2">{book.description}</p>
          {book.note && <p className="text-purple-300/70 text-xs italic">{book.note}</p>}
        </div>
      ))}
    </div>
  );

  const renderTelevision = () => (
    <div className="space-y-4">
      {television.map((show, i) => (
        <div 
          key={i} 
          className={`rounded-lg p-5 border ${
            show.core 
              ? 'bg-gradient-to-r from-amber-900/20 to-orange-900/20 border-amber-500/30' 
              : 'bg-gray-800/40 border-gray-700/40'
          }`}
        >
          <div className="flex flex-wrap items-baseline gap-2 mb-2">
            <h4 className="text-lg font-medium text-white">"{show.title}"</h4>
            {show.series && <span className="text-gray-400 text-sm">— {show.series}</span>}
            <span className="text-amber-400/80 text-sm">({show.year})</span>
            {show.core && <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded">Core Example</span>}
          </div>
          <p className="text-gray-300 text-sm leading-relaxed mb-2">{show.description}</p>
          {show.note && <p className="text-purple-300/70 text-xs italic">{show.note}</p>}
        </div>
      ))}
    </div>
  );

  const renderDoyle = () => (
    <div className="space-y-4">
      <p className="text-gray-400 text-sm mb-4">
        Arthur Conan Doyle returned to vanishing and identity themes repeatedly. These range from 
        direct vanishing-person mysteries to stories about fabricated identities and impossible disappearances.
      </p>
      {doyle.map((story, i) => (
        <div 
          key={i} 
          className={`rounded-lg p-5 border ${
            story.core 
              ? 'bg-gradient-to-r from-amber-900/20 to-orange-900/20 border-amber-500/30' 
              : 'bg-gray-800/40 border-gray-700/40'
          }`}
        >
          <div className="flex flex-wrap items-baseline gap-2 mb-2">
            <h4 className="text-lg font-medium text-white">"{story.title}"</h4>
            <span className="text-amber-400/80 text-sm">({story.year})</span>
            {story.core && <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded">Core Example</span>}
          </div>
          <p className="text-gray-500 text-sm mb-2">{story.type}</p>
          <p className="text-gray-300 text-sm leading-relaxed mb-2">{story.description}</p>
          {story.note && <p className="text-purple-300/70 text-xs italic">{story.note}</p>}
        </div>
      ))}
    </div>
  );

  const renderAdjacent = () => (
    <div className="space-y-4">
      <p className="text-gray-400 text-sm mb-4">
        These works share DNA with the vanishing lady trope — psychological manipulation, unreliable reality, 
        witnesses not believed — but have different structures.
      </p>
      {adjacent.map((work, i) => (
        <div key={i} className="bg-gray-800/40 rounded-lg p-5 border border-gray-700/40">
          <div className="flex flex-wrap items-baseline gap-2 mb-2">
            <h4 className="text-lg font-medium text-white">{work.title}</h4>
            <span className="text-gray-500 text-sm">{work.type}</span>
            <span className="text-amber-400/80 text-sm">({work.year})</span>
          </div>
          {work.director && <p className="text-gray-500 text-sm mb-1">Dir: {work.director}</p>}
          <p className="text-gray-300 text-sm leading-relaxed mb-2">{work.description}</p>
          {work.note && <p className="text-purple-300/70 text-xs italic">{work.note}</p>}
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'legend': return renderLegend();
      case 'films': return renderFilms();
      case 'books': return renderBooks();
      case 'doyle': return renderDoyle();
      case 'television': return renderTelevision();
      case 'adjacent': return renderAdjacent();
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-amber-300 mb-3">
            The Vanishing Lady
          </h1>
          <p className="text-gray-400 text-lg">
            A Trope Archive
          </p>
          <p className="text-gray-500 text-sm mt-2 max-w-2xl mx-auto">
            "She was here. I swear she was here. Why won't anyone believe me?"
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {Object.entries(sections).map(([key, { title, icon }]) => (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeSection === key
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200'
              }`}
            >
              <span className="mr-2">{icon}</span>
              {title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="min-h-96">
          {renderContent()}
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-gray-800 text-center">
          <p className="text-gray-600 text-xs">
            Compiled from a conversation about paranoid cinema, urban legends, and the horror of not being believed.
          </p>
        </div>
      </div>
    </div>
  );
};

export default VanishingLadyArchive;
