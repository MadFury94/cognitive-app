'use client';

import { useState } from 'react';
import { X, ShoppingCart, Phone } from 'lucide-react';

interface Product {
    name: string;
    price: number;
    image: string;
    category: string;
    description: string;
    ageRange: string;
    benefits: string[];
}

const products: Product[] = [
    {
        name: '12 Disney Mini Story Books',
        price: 17500,
        image: '/cogniskills/12 Disney Mini Story Books-17500.jpeg',
        category: 'Books',
        ageRange: '3–8 years',
        description: 'A boxed library of 12 Disney Mini Storybooks featuring beloved characters including Belle, Ariel, Snow White, Sleeping Beauty, Aladdin, Jasmine, Monsters Inc. and more. Each book tells a classic story in simple, engaging language perfect for young readers.',
        benefits: ['Builds reading habit and love of books', 'Improves vocabulary and comprehension', 'Familiar characters keep children engaged', 'Great for bedtime reading routines'],
    },
    {
        name: 'Alphabet and Number Blocks',
        price: 11500,
        image: '/cogniskills/Alphabet and Number Blocks-11500.jpeg',
        category: 'Blocks & Building',
        ageRange: '3+ years',
        description: 'Colourful plastic threaded letter and number blocks that children can string together to form words and sequences. Each piece is a different bright colour, making sorting and threading a fun sensory activity.',
        benefits: ['Develops fine motor skills through threading', 'Introduces letters and numbers through play', 'Colour recognition and sorting practice', 'Supports early literacy and numeracy'],
    },
    {
        name: 'Alphabet Blocks',
        price: 11500,
        image: '/cogniskills/Alphabet Blocks-11500.jpeg',
        category: 'Blocks & Building',
        ageRange: '3+ years',
        description: 'A large bag of colourful plastic uppercase alphabet letter blocks with threading holes. Children can arrange, sort, and string letters to practise the alphabet in a hands-on, tactile way.',
        benefits: ['Tactile letter recognition', 'Fine motor and hand-eye coordination', 'Threading develops concentration', 'Encourages independent play'],
    },
    {
        name: 'Alphabet Colouring Book',
        price: 4800,
        image: '/cogniskills/Alphabet Colouring Book-4800.jpeg',
        category: 'Books',
        ageRange: '3–6 years',
        description: 'A fun alphabet-shaped board book by Alka Publications featuring cartoon animal characters. The die-cut A-shaped cover and colourful illustrations introduce each letter of the alphabet in an engaging, memorable format.',
        benefits: ['Letter recognition through visual association', 'Engaging format encourages repeated reading', 'Builds pre-literacy foundations', 'Portable and durable board-book format'],
    },
    {
        name: 'Alphabet Flash Cards',
        price: 5250,
        image: '/cogniskills/Alphabet Flash Cards-5250.jpeg',
        category: 'Flash Cards',
        ageRange: '2–6 years',
        description: 'A set of laminated alphabet flash cards showing uppercase and lowercase letters alongside picture examples — A for apple, B for ball, C for cat. Each card uses bright colours and clear images for easy visual learning.',
        benefits: ['Introduces uppercase and lowercase letters', 'Picture association aids memory', 'Ideal for one-on-one teaching sessions', 'Durable laminated cards for repeated use'],
    },
    {
        name: 'Anima Clip Box',
        price: 12500,
        image: '/cogniskills/Anima Clip Box-12500.jpeg',
        category: 'Games & Puzzles',
        ageRange: '3+ years',
        description: 'A transparent bucket filled with colourful miniature animal-shaped clip figures in various colours. Children sort, count, clip and classify the figures by colour, shape or animal type — excellent for early maths and fine motor development.',
        benefits: ['Colour and shape sorting', 'Counting and early maths concepts', 'Strengthens finger grip and fine motor skills', 'Open-ended play encourages creativity'],
    },
    {
        name: 'Animal Puzzle',
        price: 2000,
        image: '/cogniskills/Animal puzzle-2000.jpeg',
        category: 'Games & Puzzles',
        ageRange: '2+ years',
        description: 'A chunky colourful foam puzzle in the shape of a hedgehog, made up of interlocking multicoloured pieces. Children assemble and disassemble the animal shape, building problem-solving skills and shape recognition.',
        benefits: ['Develops spatial reasoning', 'Builds problem-solving through trial and error', 'Safe soft foam pieces for young children', 'Introduces basic shapes and patterns'],
    },
    {
        name: 'Animal Puzzle (Set 2)',
        price: 2000,
        image: '/cogniskills/Animal Puzzle2-2000.jpeg',
        category: 'Games & Puzzles',
        ageRange: '2+ years',
        description: 'A second colourful foam puzzle in the shape of a rooster, with interlocking multicoloured pieces that snap together. This standalone set provides a different animal shape challenge for continued puzzle play.',
        benefits: ['Builds on spatial and shape skills', 'Encourages persistence and problem-solving', 'Bright colours aid visual discrimination', 'Pairs well with the hedgehog puzzle set'],
    },
    {
        name: 'Arithmetic Cup',
        price: 15250,
        image: '/cogniskills/Arithmetic Cup-15250.jpeg',
        category: 'Maths & Numbers',
        ageRange: '3+ years',
        description: 'A set of 8 pastel-coloured plastic cups each containing counting sticks. Children use the sticks and cups to practise addition, subtraction and basic arithmetic in a hands-on, concrete way. The box highlights hand-eye coordination, mental development, cognitive ability and cooperation skills.',
        benefits: ['Concrete introduction to addition and subtraction', 'Develops hand-eye coordination', 'Makes arithmetic tangible and playful', 'Encourages cooperative learning'],
    },
    {
        name: 'Baby Book',
        price: 2500,
        image: '/cogniskills/Baby Book-2500.jpeg',
        category: 'Books',
        ageRange: '0–3 years',
        description: 'A set of three small spiral-bound Baby Books covering Transportation, Animals and Literacy. Each book features bold photographs and simple labels perfect for the earliest stages of vocabulary building and visual recognition.',
        benefits: ['Early vocabulary development', 'Visual recognition through real photographs', 'Small size suits tiny hands', 'Three themes provide variety'],
    },
    {
        name: 'Ben 10 Building Blocks (60 pcs)',
        price: 7500,
        image: '/cogniskills/Ben 10 Building Blocks (60 pcs)-7500.jpeg',
        category: 'Blocks & Building',
        ageRange: '3+ years',
        description: 'A Ben 10 Alien Force branded set of 60 colourful interlocking plastic building blocks stored in a character-themed bottle. Children snap blocks together to create their own structures while engaging with their favourite cartoon theme.',
        benefits: ['Develops spatial awareness and creativity', 'Strengthens fine motor skills', 'Open-ended construction play', 'Familiar character theme increases motivation'],
    },
    {
        name: 'Ben 10 Building Blocks (80 pcs)',
        price: 9800,
        image: '/cogniskills/Ben 10 Building Blocks (80 pcs)-9800.jpeg',
        category: 'Blocks & Building',
        ageRange: '3+ years',
        description: 'An 80-piece Ben 10 Alien Force building block set in a branded bottle. The larger piece count allows children to build bigger, more complex structures, extending their planning and spatial reasoning as they play.',
        benefits: ['More pieces for bigger builds', 'Encourages planning and sequential thinking', 'Develops persistence through longer projects', 'Compatible with the 60-piece set'],
    },
    {
        name: 'Block Building Blocks',
        price: 11650,
        image: '/cogniskills/Block Building Blocks-11650.jpeg',
        category: 'Blocks & Building',
        ageRange: '3+ years',
        description: 'A bag of variable-shaped colourful plastic building blocks designed to stimulate creativity and logical thinking. The blocks come in multiple sizes and colours, allowing children to build a wide range of structures.',
        benefits: ['Stimulates creativity and logical thinking', 'Variable shapes develop spatial reasoning', 'Builds concentration and focus', 'Open-ended construction play'],
    },
    {
        name: 'Building Blocks (500 pieces)',
        price: 18000,
        image: '/cogniskills/Building Blocks (500 pieces)-18000.jpeg',
        category: 'Blocks & Building',
        ageRange: '5+ years',
        description: 'A large 500-piece set of small multicoloured interlocking building blocks with an instruction booklet showing example models. The sheer variety of pieces enables complex, detailed constructions that challenge older children\'s engineering and planning skills.',
        benefits: ['Develops advanced spatial reasoning', 'Encourages planning and sequential thinking', 'Builds patience and attention to detail', 'Instruction booklet provides guided challenges'],
    },
    {
        name: 'Card Reader',
        price: 9500,
        image: '/cogniskills/Card Reader-9500.jpeg',
        category: 'Learning Aids',
        ageRange: '2–6 years',
        description: 'A "Card Early Education Device" — a small electronic card reader that accepts picture cards and reads them aloud. Children insert cards showing objects, animals or words and the device says the name, supporting auditory learning and vocabulary development.',
        benefits: ['Auditory learning reinforces word-object association', 'Builds listening and language skills', 'Self-directed learning encourages independence', 'Supports children with limited verbal ability'],
    },
    {
        name: 'Cartoon Character School Bag with Pencil Case',
        price: 15000,
        image: '/cogniskills/Cartoon Character School Bag with Pencil Case-15000.jpeg',
        category: 'School Supplies',
        ageRange: '4–10 years',
        description: 'A pink Frozen-themed school backpack featuring Elsa and Anna on the front panel, complete with a matching Elsa pencil case. The bag has multiple compartments, mesh side pockets and padded straps for comfortable daily school use.',
        benefits: ['Spacious compartments for school organisation', 'Matching pencil case included', 'Lightweight with padded shoulder straps', 'Popular Frozen theme motivates children to carry their own bag'],
    },
    {
        name: 'Chess Junior',
        price: 5600,
        image: '/cogniskills/Chess Junior-5600.jpeg',
        category: 'Games & Puzzles',
        ageRange: '3+ years',
        description: 'A high-class junior chess set with a folding board and full set of cream and silver chess pieces. Marketed as a fun and exciting way to support children\'s intelligence development. Suitable for beginners learning the basics of chess.',
        benefits: ['Develops strategic and logical thinking', 'Builds patience and forward planning', 'Teaches turn-taking and rules', 'Introduces a lifelong skill in a child-friendly format'],
    },
    {
        name: 'Diversity Music Pad',
        price: 11800,
        image: '/cogniskills/Diversity Music Pad-11800.jpeg',
        category: 'Learning Aids',
        ageRange: '3+ years',
        description: 'A Disney Princess-themed 2-in-1 electronic learning tablet with a touch-screen learning pad and a fold-out hand-painted drawing plate. Features melodious music for auditory training, alphabet and number buttons, and interactive activities. Safety-certified non-toxic.',
        benefits: ['Auditory training through melodious music', 'Combines touch-screen learning with drawing', 'Letters, numbers and vocabulary activities', 'Disney Princess theme engages young girls'],
    },
    {
        name: 'Egg and Spoon Game',
        price: 12500,
        image: '/cogniskills/Egg and Spoon  Game-12500.jpeg',
        category: 'Games & Puzzles',
        ageRange: '3+ years',
        description: 'A classic egg-and-spoon race set including 6 plastic eggs and 4 coloured double-headed spoons (red, blue, green and yellow). Children balance eggs on spoons and race each other, developing balance, coordination and competitive play skills.',
        benefits: ['Builds balance and body coordination', 'Encourages physical activity and gross motor skills', 'Teaches turn-taking and fair play', 'Fun for group play and party activities'],
    },
    {
        name: 'Finger Counting Blocks',
        price: 12000,
        image: '/cogniskills/Finger Counting Blocks-12000.jpeg',
        category: 'Maths & Numbers',
        ageRange: '3+ years',
        description: 'A Teaching Arithmetic set of finger-shaped counting blocks designed to make number concepts concrete. Children use the hand-shaped pieces to understand that numbers correspond to quantities — 5 equals five fingers, 4 equals four fingers — and work through 20 challenges covering addition from 0 to 10.',
        benefits: ['Makes abstract number concepts concrete', 'Introduces addition through hands-on manipulation', '20 progressive challenges build confidence', 'Directly connects numbers to familiar finger counting'],
    },
    {
        name: 'Fish Find Directions',
        price: 12850,
        image: '/cogniskills/Fish Find Directions-12850.jpeg',
        category: 'Games & Puzzles',
        ageRange: '3+ years',
        description: 'A grid-based board game where children place colourful fish pieces and directional arrow cards to find matching fish by following directions. Develops colour cognition, direction recognition and logical sequencing skills simultaneously.',
        benefits: ['Teaches left, right, up and down directions', 'Colour matching and recognition', 'Logical sequencing and reasoning', 'Quiet tabletop game suitable for one or two players'],
    },
    {
        name: 'Four Colour Beads Maze',
        price: 9500,
        image: '/cogniskills/Four Colour Beads Maze-9500.jpeg',
        category: 'Games & Puzzles',
        ageRange: '3+ years',
        description: 'A wooden magnetic bead maze board with a space theme featuring rockets, planets and stars. Children use a magnetic wand to guide coloured beads through the maze channels, matching them to colour pattern cards provided. Develops fine motor control and colour sequencing.',
        benefits: ['Fine motor control through magnetic pen guidance', 'Colour recognition and pattern matching', 'Concentration and patience development', 'Space-themed design sparks imagination'],
    },
    {
        name: 'Hopscotch Kiddies Game',
        price: 9000,
        image: '/cogniskills/Hopscotch Kiddies Game-9000.jpeg',
        category: 'Games & Puzzles',
        ageRange: '3+ years',
        description: 'A large colourful PVC floor mat showing a numbered hopscotch grid (1–10) with large bold numbers and a caterpillar design. Children hop, jump and count as they move through the squares, combining physical activity with early number learning.',
        benefits: ['Combines physical movement with number learning', 'Gross motor development and coordination', 'Learning to count 1–10 through activity', 'Can be used indoors or outdoors'],
    },
    {
        name: 'Kiddies Play Pad',
        price: 13500,
        image: '/cogniskills/Kiddies Play Pad-13500.jpeg',
        category: 'Learning Aids',
        ageRange: '3+ years',
        description: 'A next-generation electronic Play Pad learning tablet featuring numbers 1–10, the full alphabet A–Z with picture associations (Apple, Bear, Cap, Dinner…), nursery songs, animal sounds, and maths functions. Includes LED display and multiple interactive learning modes.',
        benefits: ['Numbers, alphabet and vocabulary in one device', 'Auditory learning with sounds and songs', 'Interactive buttons encourage self-directed learning', 'Multiple modes keep children engaged longer'],
    },
    {
        name: 'LCD Panel Writing Tablet',
        price: 10800,
        image: '/cogniskills/LCD Panel Writing Tablet-10800.jpeg',
        category: 'Learning Aids',
        ageRange: '3+ years',
        description: 'A 12-inch LCD writing and drawing tablet with a stylus. Children draw, write and doodle on the colourful screen and erase with a single button press. Functions as a sketchpad, memo pad and to-do list. Environmentally friendly — no paper needed.',
        benefits: ['Encourages drawing and early writing practice', 'One-button erase for unlimited practice', 'No mess — no ink, no paper', 'Lock function preserves favourite drawings'],
    },
    {
        name: 'Lunch Bag',
        price: 10250,
        image: '/cogniskills/Lunch Bag-10250.jpeg',
        category: 'School Supplies',
        ageRange: '3–10 years',
        description: 'A navy blue PJ Masks character lunch bag featuring Catboy, Owlette and Gekko with the slogan "It\'s Time to Be a Hero." Has a main insulated compartment, front zip pocket, top carry handle and mesh side pockets for bottles.',
        benefits: ['Insulated to keep food fresh', 'Multiple pockets for organised packing', 'Beloved PJ Masks theme children enjoy', 'Durable material for daily school use'],
    },
    {
        name: 'Magnetic Letters Box (Set 1)',
        price: 23500,
        image: '/cogniskills/Magnetic Letters Box-23500.jpeg',
        category: 'Learning Aids',
        ageRange: '3+ years',
        description: 'A 104-piece magnetic letters box containing foam magnetic alphabet letters and numbers stored in a compartmentalised clear box. Children arrange letters on any magnetic surface to spell words and practise the alphabet. Includes both uppercase and lowercase letters.',
        benefits: ['104 pieces cover the full alphabet', 'Magnetic backing works on fridges and whiteboards', 'Foam letters are safe and easy to handle', 'Hands-on spelling and word-building practice'],
    },
    {
        name: 'Magnetic Letters Box (Set 2)',
        price: 23500,
        image: '/cogniskills/Magnetic Letters Box-2-23500.jpeg',
        category: 'Learning Aids',
        ageRange: '3+ years',
        description: 'A second set of foam magnetic letters and symbols in a clear compartmentalised storage box. This set includes additional letters, symbols and mathematical operators, extending spelling and early maths play beyond the first set.',
        benefits: ['Extends letter and number play from Set 1', 'Includes maths operators for number sentences', 'Clear storage box keeps pieces organised', 'Mix both sets for a comprehensive letter collection'],
    },
    {
        name: 'Math Intelligence Box',
        price: 15000,
        image: '/cogniskills/Math Intelligence Box-15000.jpeg',
        category: 'Maths & Numbers',
        ageRange: '3+ years',
        description: 'An "I Love Mathematics" enlightenment teaching aid set by Treehole. Contains number-picture matching cards (1–10 with animal illustrations), 3D number pieces (0–100), coloured counting sticks and an addition board covering 0–10. Covers number recognition, counting, matching and simple addition.',
        benefits: ['Covers numbers 1–100 through multiple tools', 'Picture cards link quantities to real-world objects', 'Counting sticks make addition concrete', 'Progressive difficulty suits different learning stages'],
    },
    {
        name: 'Modelling Clay',
        price: 4800,
        image: '/cogniskills/Modelling Clay-4800.jpeg',
        category: 'Creative & Art',
        ageRange: '3+ years',
        description: 'M&G brand modelling clay in a resealable yellow packet, available in multiple bright colours. EU safety standard certified and non-toxic. The clay stays soft and workable, does not dry out easily, and produces brilliant colours for creative sculpting.',
        benefits: ['Develops fine motor strength and dexterity', 'Sensory play supports sensory processing', 'Encourages creativity and imagination', 'EU safety certified — non-toxic formula'],
    },
    {
        name: 'My Alphabet Workbook',
        price: 4800,
        image: '/cogniskills/My Alphabet Workbook-4800.jpeg',
        category: 'Books',
        ageRange: '3–6 years',
        description: 'A structured alphabet workbook covering uppercase and lowercase letters. For each letter, children practise tracing, colouring, connecting, circling and identifying the letter among similar letters. Clear layout with ample practice space on every page.',
        benefits: ['Structured letter formation practice', 'Multiple activity types reinforce each letter', 'Covers both uppercase and lowercase', 'Builds handwriting readiness'],
    },
    {
        name: 'Nelly Bold Building Blocks',
        price: 11650,
        image: '/cogniskills/Nelly Bold Building Blocks-11650.jpeg',
        category: 'Blocks & Building',
        ageRange: '1+ years',
        description: 'A set of large, chunky colourful building blocks in a carry-bag style container with animal character illustrations. Includes a small figure and special connector pieces. The large size makes these blocks ideal for toddlers developing early construction skills.',
        benefits: ['Large pieces safe for toddlers', 'Easy to grip and connect for small hands', 'Character illustrations spark imaginative play', 'Carry bag makes for easy storage and transport'],
    },
    {
        name: 'Number Flash Cards',
        price: 5250,
        image: '/cogniskills/Number Flash cardsN5250.jpeg',
        category: 'Flash Cards',
        ageRange: '2–6 years',
        description: 'A set of laminated number flash cards showing numerals with corresponding picture quantities — number 1 with one flower image, clearly printed in large bold font. Cards are ring-bound for easy handling and storage.',
        benefits: ['Links numerals to quantities visually', 'Large clear print easy for young children to read', 'Ring binding keeps cards together and organised', 'Pairs well with the Alphabet Flash Cards set'],
    },
    {
        name: 'Nuts and Bolts',
        price: 9500,
        image: '/cogniskills/Nuts and Bolts-9500.jpeg',
        category: 'Games & Puzzles',
        ageRange: '3+ years',
        description: 'A set of colourful plastic nuts and bolts in red, blue, yellow and green. Children screw and unscrew the matching pieces, developing the hand rotation and bilateral coordination skills that underpin many everyday self-care tasks.',
        benefits: ['Develops bilateral hand coordination', 'Strengthens wrist rotation and grip', 'Colour matching adds a cognitive element', 'Directly supports self-care skill development'],
    },
    {
        name: 'Occupational & Communication Flash Cards',
        price: 8000,
        image: '/cogniskills/Occupational  & Communication Flash Cards-8000.jpeg',
        category: 'Flash Cards',
        ageRange: '2+ years',
        description: 'Two sets of communication and daily routine flash cards. One set features simple illustrated daily activity phrases ("I want to shower", "Put on Pajamas") to support communication for non-verbal or minimally verbal children. Ideal for use in ABA therapy and daily routine training.',
        benefits: ['Supports non-verbal and minimally verbal children', 'Builds functional communication skills', 'Daily routine cards support independence training', 'Directly applicable to ABA and OT therapy sessions'],
    },
    {
        name: 'Sank Magic Copy Book',
        price: 8000,
        image: '/cogniskills/Sank Magic Copy Book-8000.jpeg',
        category: 'Books',
        ageRange: '3+ years',
        description: 'A Sank Magic Practice Copybook for preschoolers (Ages 3+) with a maths theme. The reusable book uses special ink pens — included — that write on the grooved pages and wipe clean, allowing children to practise number writing and maths exercises repeatedly without wasting paper.',
        benefits: ['Reusable — wipes clean for unlimited practice', 'Special groove guides help with correct number formation', 'Includes magic ink pens', 'Eco-friendly alternative to disposable workbooks'],
    },
    {
        name: 'Spelling Game',
        price: 14500,
        image: '/cogniskills/Spelling Game-14500.jpeg',
        category: 'Games & Puzzles',
        ageRange: '3+ years',
        description: 'A cognitive alphabet spelling game with picture cards and colourful 3D letter pieces. Children look at a picture card (frog, bird, moon) and select the correct letters to spell the word on the card. Exercises cognitive alphabet knowledge and thinking skills simultaneously.',
        benefits: ['Connects reading, spelling and vocabulary', 'Picture-word matching builds comprehension', 'Hands-on letters reinforce letter formation', 'Progressive difficulty as word length increases'],
    },
    {
        name: 'Toilet Training Visual Chart',
        price: 12500,
        image: '/cogniskills/Toilet Training Visual Chart-12500.jpeg',
        category: 'Learning Aids',
        ageRange: '2–5 years',
        description: 'A large, clearly illustrated visual chart showing the 6-step bathroom routine: 1. Go to the bathroom, 2. Pull pants down, 3. Sit on the toilet, 4. Wipe carefully, 5. Flush the toilet, 6. Wash hands. Designed to support toilet training for children who benefit from visual routines, including children with autism.',
        benefits: ['Visual routine reduces anxiety around toilet training', 'Step-by-step format builds independence', 'Particularly effective for children with autism', 'Large clear illustrations easy to follow'],
    },
    {
        name: 'Toy Story Music Pad',
        price: 11800,
        image: '/cogniskills/Toy Story Music Pad-11800.jpeg',
        category: 'Learning Aids',
        ageRange: '3+ years',
        description: 'A Toy Story 4-themed 2-in-1 electronic learning tablet with touch-screen learning functions and a fold-out drawing plate. Features the full alphabet, numbers, melodious music for auditory training, and interactive learning modes. Woody and Buzz Lightyear characters appear throughout.',
        benefits: ['Auditory training through music and sounds', 'Alphabet and number learning activities', '2-in-1 learning pad and drawing board', 'Toy Story theme motivates reluctant learners'],
    },
    {
        name: 'Trace Digit Workbook',
        price: 5700,
        image: '/cogniskills/Trace Digit Workbook-5700.jpeg',
        category: 'Books',
        ageRange: '3+ years',
        description: 'An Art Frog Trace Digit number handwriting practice workbook with 64+ pages covering number tracing, counting ("How many?"), sight words and colouring activities. Suitable for preschoolers beginning to write numbers and develop early numeracy.',
        benefits: ['64+ pages of structured number practice', 'Combines tracing, counting and colouring', 'Builds number writing readiness', 'Sight words section supports early reading'],
    },
    {
        name: 'WH-Question Cards',
        price: 9500,
        image: '/cogniskills/WH-Question Cards-9500.jpeg',
        category: 'Flash Cards',
        ageRange: '3+ years',
        description: 'A deck of WH-question cards with illustrated scenes and questions requiring children to identify spatial relationships and positions ("Which man is in between?"). Builds comprehension, reasoning and language skills through picture-based question and answer activities.',
        benefits: ['Builds language comprehension and reasoning', 'WH-questions develop critical thinking', 'Picture-based format accessible to non-readers', 'Directly supports speech and language therapy goals'],
    },
    {
        name: 'Wooden Lower Case Board',
        price: 11500,
        image: '/cogniskills/Wooden Lower Case Board-11500.jpeg',
        category: 'Learning Aids',
        ageRange: '3+ years',
        description: 'A wooden peg board displaying the full lowercase alphabet (a–z) with each raised 3D letter in a different colour and a corresponding animal illustration beneath each letter. Children remove and replace the chunky letter pegs to practise the alphabet.',
        benefits: ['Full lowercase alphabet in one board', '3D raised letters build tactile letter recognition', 'Animal illustrations aid letter-sound association', 'Chunky pegs develop fine motor grip'],
    },
    {
        name: 'Wooden Number Board',
        price: 11500,
        image: '/cogniskills/Wooden Number board -11500.jpeg',
        category: 'Maths & Numbers',
        ageRange: '3+ years',
        description: 'A wooden peg board displaying numbers 1–20 plus mathematical operators (+, –, ×, ÷, =) as large 3D colourful raised pieces. Each number includes a written memory rhyme to aid retention. Children remove and replace the number pegs in sequence or by instruction.',
        benefits: ['Numbers 1–20 plus operators in one set', 'Memory rhymes support number retention', 'Tactile manipulation reinforces number recognition', 'Extends beyond basic 1–10 sets'],
    },
    {
        name: 'Wooden Shapes Board',
        price: 11500,
        image: '/cogniskills/Wooden Shapes Board-11500.jpeg',
        category: 'Learning Aids',
        ageRange: '2+ years',
        description: 'A wooden peg board with 12 colourful 3D shape pieces — oval, square, diamond, circle, triangle, rhombus, heart, pentagon, hexagon, star, octagon and rectangle. Each shape is labelled and in a distinct colour, teaching shape names, visual discrimination and colour recognition.',
        benefits: ['12 shapes including less common shapes (rhombus, hexagon)', 'Labelled shapes introduce shape vocabulary', 'Shape-hole matching develops spatial reasoning', 'Large colourful pieces suitable for toddlers'],
    },
    {
        name: 'Wooden Uppercase Board',
        price: 11500,
        image: '/cogniskills/Wooden Uppercase board-11500.jpeg',
        category: 'Learning Aids',
        ageRange: '3+ years',
        description: 'A wooden peg board displaying the full uppercase alphabet (A–Z) with 3D colourful letter pegs and corresponding word and picture references beneath each letter (A for apple, B for book, C for cake…). Pairs perfectly with the Wooden Lower Case Board.',
        benefits: ['Full uppercase alphabet in one board', 'Word and picture references aid phonics learning', 'Pairs with Wooden Lower Case Board for complete set', 'Builds letter recognition and early phonics'],
    },
    {
        name: 'Word Search Puzzle Book',
        price: 4800,
        image: '/cogniskills/Word Search Puzzle Book-4800.jpeg',
        category: 'Books',
        ageRange: '7+ years',
        description: 'A large-print word search puzzle book containing 40 wordsearch puzzles to solve. The large print format makes it accessible and reduces visual strain. Searching for hidden words builds focus, visual scanning, spelling recognition and sustained attention.',
        benefits: ['40 puzzles provide extended engagement', 'Large print reduces visual fatigue', 'Builds visual scanning and sustained attention', 'Supports spelling recognition in an enjoyable format'],
    },
];

const categories = ['All', ...Array.from(new Set(products.map(p => p.category))).sort()];

function formatPrice(price: number) {
    return '₦' + price.toLocaleString('en-NG');
}

function whatsappLink(productName: string, price: number) {
    const msg = encodeURIComponent(`Hello Cogniskills, I'd like to order: ${productName} (${formatPrice(price)})`);
    return `https://wa.me/2348038586878?text=${msg}`;
}

export default function ShopGrid() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const filtered = products.filter(p => {
        const matchCat = activeCategory === 'All' || p.category === activeCategory;
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    return (
        <section className="py-16 lg:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Search + filter */}
                <div className="mb-10 space-y-4">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat
                                    ? 'bg-brand-600 text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-brand-50 hover:text-brand-600'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <p className="text-sm text-gray-500 mb-6">{filtered.length} {filtered.length === 1 ? 'product' : 'products'}</p>

                {/* Grid */}
                {filtered.length === 0 ? (
                    <p className="text-center text-gray-400 py-16">No products found.</p>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
                        {filtered.map(product => (
                            <div
                                key={product.name}
                                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group cursor-pointer"
                                onClick={() => setSelectedProduct(product)}
                            >
                                <div className="aspect-square bg-gray-50 overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="p-4 flex flex-col flex-grow">
                                    <span className="text-xs font-semibold text-brand-600 uppercase tracking-wide mb-1">{product.category}</span>
                                    <h3 className="text-sm font-bold text-gray-900 leading-snug mb-2 flex-grow">{product.name}</h3>
                                    <p className="text-lg font-bold text-gray-900 mb-3">{formatPrice(product.price)}</p>
                                    <button
                                        onClick={e => { e.stopPropagation(); setSelectedProduct(product); }}
                                        className="w-full py-2 px-3 border-2 border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white text-sm font-bold rounded-xl transition-colors"
                                    >
                                        View details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Info banner */}
                <div className="mt-16 bg-gradient-to-br from-brand-50 to-amber-50 rounded-2xl p-8 text-center">
                    <Phone className="w-8 h-8 text-brand-600 mx-auto mb-3" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Need help choosing?</h3>
                    <p className="text-gray-600 mb-4 max-w-md mx-auto">Our team can recommend the right materials based on your child's age, needs and developmental goals.</p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a href="tel:08038586878" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-full transition-colors">Call us</a>
                        <a href="https://wa.me/2348038586878" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full transition-colors">WhatsApp us</a>
                    </div>
                </div>
            </div>

            {/* Product detail modal */}
            {selectedProduct && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    onClick={() => setSelectedProduct(null)}
                >
                    <div
                        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <div className="sticky top-0 bg-white z-10 flex justify-end p-4 border-b border-gray-100">
                            <button
                                onClick={() => setSelectedProduct(null)}
                                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                                aria-label="Close"
                            >
                                <X className="w-5 h-5 text-gray-600" />
                            </button>
                        </div>

                        <div className="p-6 sm:p-8">
                            <div className="grid sm:grid-cols-2 gap-6 mb-6">
                                {/* Image */}
                                <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50">
                                    <img
                                        src={selectedProduct.image}
                                        alt={selectedProduct.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Core info */}
                                <div className="flex flex-col justify-between">
                                    <div>
                                        <span className="text-xs font-bold text-brand-600 uppercase tracking-wide">{selectedProduct.category}</span>
                                        <h2 className="text-xl font-bold text-gray-900 mt-1 mb-2">{selectedProduct.name}</h2>
                                        <p className="text-sm text-gray-500 mb-4">Age: {selectedProduct.ageRange}</p>
                                        <p className="text-3xl font-bold text-gray-900 mb-6">{formatPrice(selectedProduct.price)}</p>
                                    </div>
                                    <a
                                        href={whatsappLink(selectedProduct.name, selectedProduct.price)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                        Order on WhatsApp
                                    </a>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="mb-6">
                                <h3 className="font-bold text-gray-900 mb-2">About this product</h3>
                                <p className="text-gray-600 leading-relaxed">{selectedProduct.description}</p>
                            </div>

                            {/* Benefits */}
                            <div className="bg-gradient-to-br from-brand-50 to-amber-50 rounded-2xl p-5">
                                <h3 className="font-bold text-gray-900 mb-3">Developmental benefits</h3>
                                <ul className="space-y-2">
                                    {selectedProduct.benefits.map((b, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                            <span className="w-1.5 h-1.5 rounded-full bg-brand-600 flex-shrink-0 mt-1.5" />
                                            {b}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
