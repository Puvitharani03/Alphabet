// Data source for all alphabet letters, imaginary words, and animation configurations.

export interface LetterData {
  char: string;
  word: string;
  emoji: string;
  color: string;
  textColor: string;
  animation: string;
  description: string;
}

export const alphabetData: LetterData[] = [
  { char: 'A', word: 'Apple Astronaut', emoji: '🍎👨‍🚀', color: 'bg-red-400', textColor: 'text-red-900', animation: 'bounce', description: 'An apple floating in space!' },
  { char: 'B', word: 'Banana Boat', emoji: '🍌🚤', color: 'bg-yellow-300', textColor: 'text-yellow-900', animation: 'wobble', description: 'A banana sailing on the sea.' },
  { char: 'C', word: 'Cat Cloud', emoji: '🐱☁️', color: 'bg-blue-200', textColor: 'text-blue-900', animation: 'float', description: 'A fluffy cat shaped like a cloud.' },
  { char: 'D', word: 'Dino Donut', emoji: '🦖🍩', color: 'bg-green-400', textColor: 'text-green-900', animation: 'shake', description: 'A T-Rex eating a giant sprinkle donut.' },
  { char: 'E', word: 'Elephant Emoji', emoji: '🐘😎', color: 'bg-gray-400', textColor: 'text-gray-900', animation: 'pulse', description: 'An elephant wearing cool sunglasses.' },
  { char: 'F', word: 'Fairy Fish', emoji: '🧚‍♀️🐠', color: 'bg-pink-300', textColor: 'text-pink-900', animation: 'swim', description: 'A magical fish with fairy wings.' },
  { char: 'G', word: 'Ghost Guitar', emoji: '👻🎸', color: 'bg-purple-300', textColor: 'text-purple-900', animation: 'jello', description: 'A spooky ghost playing rock and roll.' },
  { char: 'H', word: 'Hippo Hat', emoji: '🦛🎩', color: 'bg-indigo-300', textColor: 'text-indigo-900', animation: 'pop', description: 'A hippo wearing a fancy top hat.' },
  { char: 'I', word: 'Ice Cream Island', emoji: '🍦🏝️', color: 'bg-teal-200', textColor: 'text-teal-900', animation: 'melt', description: 'An island made entirely of ice cream.' },
  { char: 'J', word: 'Jellyfish Jet', emoji: '🪼✈️', color: 'bg-cyan-300', textColor: 'text-cyan-900', animation: 'zoom', description: 'A jellyfish flying faster than a plane.' },
  { char: 'K', word: 'Kangaroo King', emoji: '🦘👑', color: 'bg-orange-300', textColor: 'text-orange-900', animation: 'hop', description: 'The ruler of the outback hopping around.' },
  { char: 'L', word: 'Lemon Lamp', emoji: '🍋💡', color: 'bg-yellow-200', textColor: 'text-yellow-800', animation: 'glow', description: 'A sour lemon that lights up the room.' },
  { char: 'M', word: 'Moon Muffin', emoji: '🌙🧁', color: 'bg-indigo-200', textColor: 'text-indigo-900', animation: 'spin', description: 'A delicious muffin from outer space.' },
  { char: 'N', word: 'Ninja Noodle', emoji: '🥷🍜', color: 'bg-red-300', textColor: 'text-red-900', animation: 'slice', description: 'A noodle that knows karate.' },
  { char: 'O', word: 'Octopus Orange', emoji: '🐙🍊', color: 'bg-orange-400', textColor: 'text-orange-900', animation: 'wiggle', description: 'An octopus juggling juicy oranges.' },
  { char: 'P', word: 'Pizza Planet', emoji: '🍕🪐', color: 'bg-yellow-400', textColor: 'text-yellow-900', animation: 'rotate', description: 'A planet made of cheese and pepperoni.' },
  { char: 'Q', word: 'Queen Quack', emoji: '👸🦆', color: 'bg-pink-400', textColor: 'text-pink-900', animation: 'bow', description: 'A royal duck wearing a crown.' },
  { char: 'R', word: 'Robot Rabbit', emoji: '🤖🐰', color: 'bg-gray-300', textColor: 'text-gray-800', animation: 'mechanical', description: 'A bunny made of metal and gears.' },
  { char: 'S', word: 'Star Snake', emoji: '⭐🐍', color: 'bg-green-300', textColor: 'text-green-900', animation: 'slither', description: 'A snake that glows like a star.' },
  { char: 'T', word: 'Turtle Taxi', emoji: '🐢🚕', color: 'bg-green-500', textColor: 'text-green-100', animation: 'drive', description: 'A slow but steady ride to school.' },
  { char: 'U', word: 'Unicorn Umbrella', emoji: '🦄☂️', color: 'bg-purple-200', textColor: 'text-purple-900', animation: 'open', description: 'An umbrella with a magical horn.' },
  { char: 'V', word: 'Volcano Violin', emoji: '🌋🎻', color: 'bg-red-500', textColor: 'text-red-100', animation: 'explode', description: 'Music so hot it erupts!' },
  { char: 'W', word: 'Whale Wagon', emoji: '🐋🚃', color: 'bg-blue-400', textColor: 'text-blue-900', animation: 'roll', description: 'A giant whale pulling a train.' },
  { char: 'X', word: 'Xylophone X-Ray', emoji: '🎹🦴', color: 'bg-slate-300', textColor: 'text-slate-900', animation: 'skeleton', description: 'Seeing the music inside your bones.' },
  { char: 'Y', word: 'Yeti Yo-Yo', emoji: '⛄🪀', color: 'bg-cyan-200', textColor: 'text-cyan-900', animation: 'yo-yo', description: 'A snow monster playing tricks.' },
  { char: 'Z', word: 'Zebra Zipper', emoji: '🦓🤐', color: 'bg-neutral-200', textColor: 'text-neutral-900', animation: 'zip', description: 'A zebra that zips up its stripes.' },
];
