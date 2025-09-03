const animalList = [
    'aardvark.webp', 'addax.webp', 'alligator.webp', 'alpaca.webp', 'anteater.webp',
    'antelope.webp', 'aoudad.webp', 'ape.webp', 'argali.webp', 'armadillo.webp',
    'baboon.webp', 'badger.webp', 'bald_eagle.webp', 'basilisk.webp', 'bat.webp',
    'bear.webp', 'beaver.webp', 'bighorn.webp', 'bison.webp', 'blue_crab.webp',
    'boar.webp', 'budgerigar.webp', 'buffalo.webp', 'bull.webp', 'bumble_bee.webp',
    'bunny.webp', 'burro.webp', 'camel.webp', 'canary.webp', 'capybara.webp',
    'cat.webp', 'chameleon.webp', 'chamois.webp', 'cheetah.webp', 'chicken.webp',
    'chimpanzee.webp', 'chinchilla.webp', 'chipmunk.webp', 'civet.webp', 'coati.webp',
    'colt.webp', 'cougar.webp', 'cow.webp', 'coyote.webp', 'crocodile.webp',
    'crow.webp', 'deer.webp', 'dingo.webp', 'doe.webp', 'dog.webp',
    'donkey.webp', 'dormouse.webp', 'dromedary.webp', 'duckbill_platypus.webp', 'dugong.webp',
    'dung_beetle.webp', 'eagle_owl.webp', 'eland.webp', 'elephant.webp', 'elk.webp',
    'ermine.webp', 'ewe.webp', 'fawn.webp', 'ferret.webp', 'finch.webp',
    'fish.webp', 'fox.webp', 'frog.webp', 'gazelle.webp', 'gemsbok.webp',
    'gila_monster.webp', 'giraffe.webp', 'gnu.webp', 'goat.webp', 'gopher.webp',
    'gorilla.webp', 'grizzly_bear.webp', 'ground_hog.webp', 'guanaco.webp', 'guinea_pig.webp',
    'hamster.webp', 'hare.webp', 'hartebeest.webp', 'hedgehog.webp', 'highland_cow.webp',
    'hippopotamus.webp', 'hog.webp', 'horse.webp', 'hyena.webp', 'ibex.webp',
    'iguana.webp', 'impala.webp', 'jackal.webp', 'jaguar.webp', 'jerboa.webp',
    'kangaroo.webp', 'kitten.webp', 'koala.webp', 'lamb.webp', 'lemur.webp',
    'leopard.webp', 'lion.webp', 'lizard.webp', 'llama.webp', 'lovebird.webp',
    'lynx.webp', 'mandrill.webp', 'mare.webp', 'marmoset.webp', 'marten.webp',
    'meerkat.webp', 'mink.webp', 'mole.webp', 'mongoose.webp', 'monkey.webp',
    'moose.webp', 'mountain_goat.webp', 'mouse.webp', 'mule.webp', 'musk_deer.webp',
    'musk_ox.webp', 'muskrat.webp', 'mustang.webp', 'mynah_bird.webp', 'newt.webp',
    'ocelot.webp', 'octopus.webp', 'okapi.webp', 'opossum.webp', 'orangutan.webp',
    'oryx.webp', 'otter.webp', 'ox.webp', 'panda.webp', 'panther.webp',
    'parakeet.webp', 'parrot.webp', 'peccary.webp', 'pig.webp', 'polar_bear.webp',
    'pony.webp', 'porcupine.webp', 'porpoise.webp', 'prairie_dog.webp', 'pronghorn.webp',
    'puma.webp', 'puppy.webp', 'quagga.webp', 'rabbit.webp', 'raccoon.webp',
    'ram.webp', 'rat.webp', 'reindeer.webp', 'rhinoceros.webp', 'rooster.webp',
    'salamander.webp', 'seal.webp', 'sheep.webp', 'shrew.webp', 'silver_fox.webp',
    'skunk.webp', 'sloth.webp', 'snake.webp', 'snowy_owl.webp', 'springbok.webp',
    'squirrel.webp', 'stallion.webp', 'starfish.webp', 'steer.webp', 'tapir.webp',
    'thorny_devil.webp', 'tiger.webp', 'toad.webp', 'turtle.webp', 'vicuna.webp',
    'walrus.webp', 'warthog.webp', 'waterbuck.webp', 'weasel.webp', 'whale.webp',
    'wildcat.webp', 'wolf.webp', 'wolverine.webp', 'wombat.webp', 'woodchuck.webp',
    'yak.webp', 'zebra.webp', 'zebu.webp'
];

document.addEventListener('DOMContentLoaded', function() {
    const generateBtn = document.getElementById('generate-btn');
    const animalCountInput = document.getElementById('animal-count');
    const animalGallery = document.getElementById('animal-gallery');
    const loadingDiv = document.getElementById('loading');

    generateBtn.addEventListener('click', generateAnimals);
    
    animalCountInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            generateAnimals();
        }
    });

    async function generateAnimals() {
        const count = parseInt(animalCountInput.value);
        
        if (isNaN(count) || count < 1) {
            alert('Please enter a valid number (minimum 1)');
            return;
        }
        
        if (count > 99) {
            alert('Maximum 99 animals at a time');
            animalCountInput.value = 99;
            return;
        }
        
        animalGallery.innerHTML = '';
        loadingDiv.classList.remove('hidden');
        
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const selectedAnimals = getRandomAnimals(count);
        
        loadingDiv.classList.add('hidden');
        
        selectedAnimals.forEach((animal, index) => {
            setTimeout(() => {
                const card = createAnimalCard(animal);
                animalGallery.appendChild(card);
            }, index * 100);
        });
    }
    
    function getRandomAnimals(count) {
        const shuffled = [...animalList].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, Math.min(count, shuffled.length));
    }
    
    function createAnimalCard(animalFile) {
        const card = document.createElement('div');
        card.className = 'animal-card';
        
        const animalName = formatAnimalName(animalFile);
        
        // Try to use local image first, fallback to placeholder
        const img = document.createElement('img');
        img.alt = animalName;
        img.loading = 'lazy';
        
        // Try local image
        img.src = `images/animals/${animalFile}`;
        img.onerror = function() {
            // Fallback to placeholder if local image doesn't exist
            this.src = `https://via.placeholder.com/400x300/4CAF50/ffffff?text=${encodeURIComponent(animalName)}`;
        };
        
        const title = document.createElement('h3');
        title.textContent = animalName;
        
        card.appendChild(img);
        card.appendChild(title);
        
        return card;
    }
    
    function formatAnimalName(filename) {
        return filename
            .replace('.webp', '')
            .replace('.jpg', '')
            .replace('.png', '')
            .replace(/_/g, ' ')
            .replace(/-/g, ' ')
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }
    
    const placeholderAnimals = [
        'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?w=400&h=300&fit=crop'
    ];
    
    window.addEventListener('online', function() {
        console.log('Connection restored');
    });
    
    window.addEventListener('offline', function() {
        console.log('Connection lost - using cached content');
    });
});