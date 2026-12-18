import { useState } from 'react';
 
const articles = [
  // 1. CAT DENTAL CARE
  {
    id: 1,
    title: "How to Look After Your Cat's Teeth",
    description: "Learn how to maintain your cat's oral hygiene and recognize dental problems.",
    image: "/images/cat-teeth.jpg",
    category: "Cat Dental Care",
    source: "Purina EU",
    sourceUrl: "https://www.purina.eu/articles/cats/health/dental/looking-after-cat-teeth",
    sponsored: true,
    content: [
      {
        heading: "Why is dental care important?",
        text: "Plaque can accumulate on your cat's teeth and gradually harden into tartar. This may irritate the gums, cause gingivitis and contribute to periodontal disease or tooth loss."
      },
      {
        heading: "Warning signs",
        text: "Look for bad breath, red gums, yellow or brown deposits on teeth, drooling, difficulty eating, dropping food or chewing on one side."
      },
      {
        heading: "How to brush your cat's teeth",
        text: "Introduce brushing gradually. Use a soft toothbrush designed for cats and toothpaste formulated specifically for cats. Never use human toothpaste."
      },
      {
        heading: "Make it a positive routine",
        text: "Choose a calm time, allow your cat to become familiar with the toothbrush and toothpaste, and reward small steps. Ask your veterinary professional to demonstrate the correct technique."
      },
      {
        heading: "When to visit the vet",
        text: "If your cat shows signs of dental discomfort or has persistent bad breath, arrange a veterinary examination. Some dental problems require professional cleaning or treatment."
      }
    ]
  },
 
  // 2. BAD BREATH IN CATS
  {
    id: 2,
    title: "Bad Breath in Cats",
    description: "Discover common causes of bad breath in cats and when to seek veterinary advice.",
    image: "/images/cat-bad-breath.jpg",
    category: "Cat Health",
    source: "Purina EU",
    sourceUrl: "https://www.purina.eu/articles/cats/health/dental/bad-breath-in-cats",
    sponsored: true,
    content: [
      {
        heading: "Is bad breath normal?",
        text: "Persistent unpleasant breath in cats should not be ignored. It can be a sign of dental disease or another underlying health problem."
      },
      {
        heading: "Common causes",
        text: "Possible causes include plaque, gingivitis, periodontal disease and inflammation of the mouth. Diet and certain behaviours, such as eating non-food materials, may also contribute."
      },
      {
        heading: "Other possible health problems",
        text: "Some medical conditions, including kidney disease and diabetes, may also affect a cat's breath. A veterinarian needs to investigate the cause."
      },
      {
        heading: "How can you help?",
        text: "Maintain an appropriate dental-care routine, monitor your cat's eating habits and arrange regular veterinary check-ups."
      },
      {
        heading: "When should you visit a vet?",
        text: "Arrange an examination if your cat has persistent or unusually strong breath, drooling, difficulty eating or changes in behaviour."
      }
    ]
  },
 
  // 3. BAD BREATH IN DOGS
  {
    id: 3,
    title: "Bad Breath in Dogs",
    description: "Understand why your dog may have bad breath and how dental care can help.",
    image: "/images/dog-bad-breath.jpg",
    category: "Dog Dental Care",
    source: "Purina EU",
    sourceUrl: "https://www.purina.eu/articles/dogs/health/dental/halitosis",
    sponsored: true,
    content: [
      {
        heading: "What causes bad breath?",
        text: "Bad breath in dogs can sometimes be temporary, but persistent unpleasant breath may indicate dental problems that need attention."
      },
      {
        heading: "Gingivitis",
        text: "Gingivitis is inflammation of the gums caused by plaque accumulation. Signs can include redness, swelling and bleeding."
      },
      {
        heading: "Periodontal disease",
        text: "When dental problems are left untreated, bacteria can affect the tissues supporting the teeth. This may cause discomfort and eventually tooth loss."
      },
      {
        heading: "Preventing dental problems",
        text: "Regular brushing with dog-specific toothpaste and suitable dental-care products can help maintain oral hygiene. Dental products should complement, not replace, brushing."
      },
      {
        heading: "When to seek veterinary advice",
        text: "Persistent bad breath, bleeding gums, difficulty eating or signs of mouth pain should be checked by a veterinarian."
      }
    ]
  },
 
  // 4. DOG FOOD AND NUTRITION
  {
    id: 4,
    title: "How Much Food Should I Feed My Dog?",
    description: "Understand your dog's nutritional needs and how to choose suitable daily portions.",
    image: "/images/dog-feeding.jpg",
    category: "Dog Nutrition",
    source: "Chewy",
    sourceUrl: "https://www.chewy.com/education/dog/food-and-nutrition/how-much-food-to-feed-my-dog",
    content: [
      {
        heading: "Every dog has different needs",
        text: "The correct amount of food depends on several factors, including age, breed, weight, body condition, activity level and general health."
      },
      {
        heading: "Consider your dog's age",
        text: "Puppies need nutrition that supports growth, while adult and senior dogs have different energy requirements. Choose food appropriate for your dog's life stage."
      },
      {
        heading: "Activity and health",
        text: "Active dogs may require more calories than less active dogs. Pregnancy, nursing and certain medical conditions can also change nutritional requirements."
      },
      {
        heading: "Read the feeding guide",
        text: "Use the feeding instructions on your dog's food packaging as a starting point. Different foods have different calorie contents, so portions should not be based on cup measurements alone."
      },
      {
        heading: "Create a feeding routine",
        text: "Measure daily portions consistently and monitor your dog's weight and body condition. Many adult dogs do well with two meals per day, but individual needs vary."
      },
      {
        heading: "Ask your veterinarian",
        text: "Your veterinarian can help determine an appropriate calorie target and feeding amount, especially if your dog has a medical condition or needs to change weight."
      }
    ]
  },
 
  // 5. CANCER IN CATS
  {
    id: 5,
    title: "Cancer in Cats: Signs and Awareness",
    description: "Learn about possible warning signs of feline cancer and the importance of early veterinary attention.",
    image: "/images/cat-cancer-awareness.jpg",
    category: "Cat Health",
    source: "Chewy",
    sourceUrl: "https://www.chewy.com/education/cat/health-and-wellness/cancer-in-cats",
    content: [
      {
        heading: "What is cancer in cats?",
        text: "Cancer develops when abnormal cells grow and divide uncontrollably. Some tumors are benign, while malignant tumors can invade nearby tissues or spread to other parts of the body."
      },
      {
        heading: "Common types of feline cancer",
        text: "Cancer can affect different parts of a cat's body. Examples include lymphoma, mammary tumors, mast cell tumors, bone cancer and squamous cell carcinoma."
      },
      {
        heading: "Warning signs to watch for",
        text: "Possible signs include unexplained weight changes, lumps, swelling, wounds that do not heal, changes in appetite, difficulty eating, vomiting, diarrhea or unusual bleeding."
      },
      {
        heading: "How is cancer diagnosed?",
        text: "A veterinarian may recommend a physical examination, blood tests, imaging or a tissue sample to investigate suspicious symptoms. The appropriate tests depend on the individual cat."
      },
      {
        heading: "Treatment and support",
        text: "Treatment depends on the type, location and stage of the cancer. Options may include surgery, radiation therapy or chemotherapy. Your veterinarian can explain the available choices."
      },
      {
        heading: "The importance of regular check-ups",
        text: "Not every lump or unusual symptom means cancer. However, changes in your cat's health should be investigated promptly rather than ignored."
      }
    ]
  },
 
  // 6. BATHING A CAT
  {
    id: 6,
    title: "How to Bathe a Cat",
    description: "Helpful bathing tips to keep your cat comfortable, clean and safe.",
    image: "/images/bathing-cat.jpg",
    category: "Cat Grooming",
    source: "Chewy",
    sourceUrl: "https://www.chewy.com/education/cat/grooming/how-to-bathe-a-cat-step-by-step-tips-from-a-professional-groomer%22.",
    content: [
      {
        heading: "Do cats need baths?",
        text: "Most cats groom themselves and do not need frequent baths. Bathing may be necessary when a cat becomes particularly dirty or cannot groom itself properly."
      },
      {
        heading: "Prepare before bathing",
        text: "Gather cat-safe shampoo, towels and other necessary supplies. Brush your cat before bathing to remove loose hair and tangles."
      },
      {
        heading: "Keep your cat comfortable",
        text: "Use lukewarm water and place a non-slip mat in the bathing area. Keep the environment calm and avoid sudden movements or loud noises."
      },
      {
        heading: "Wash gently",
        text: "Wet your cat gently from behind the ears down, avoiding the face and ears. Apply shampoo according to its instructions and rinse thoroughly."
      },
      {
        heading: "Drying and aftercare",
        text: "Wrap your cat in a soft towel and dry it gently. Keep your cat in a warm, comfortable area until its coat is dry."
      },
      {
        heading: "Ask a professional when needed",
        text: "If your cat becomes extremely stressed, has skin problems or needs special grooming, consult a veterinarian or professional groomer."
      }
    ]
  },
 
  // 7. INTRODUCING CATS
  {
    id: 7,
    title: "How to Introduce Cats",
    description: "A gradual approach to helping two cats become comfortable with each other.",
    image: "/images/introducing-cats.jpg",
    category: "Cat Behaviour",
    source: "Chewy",
    sourceUrl: "https://www.chewy.com/education/cat/new-cat/can-socialize-cat-tips-introducing-cats",
    content: [
      {
        heading: "Why introductions take time",
        text: "Cats can be territorial and may feel uncomfortable when another cat enters their home. A slow introduction helps reduce stress and gives both cats time to adjust."
      },
      {
        heading: "Start with separate spaces",
        text: "Give the new cat its own comfortable room with food, water, a litter box and a resting place. Allow both cats to become familiar with the new environment."
      },
      {
        heading: "Introduce familiar scents",
        text: "Allow the cats to become familiar with each other's scent by exchanging bedding or gently rubbing a clean cloth against one cat and placing it near the other."
      },
      {
        heading: "Gradual visual introductions",
        text: "Once both cats appear comfortable, allow them to see each other from a safe distance, using a barrier if necessary. Keep early interactions short and positive."
      },
      {
        heading: "Supervise their interactions",
        text: "Observe their body language and do not force contact. Hissing, hiding or growling can indicate discomfort. Give them more time if either cat appears stressed."
      },
      {
        heading: "Be patient",
        text: "Some cats adjust quickly, while others need weeks or longer. If serious aggression or ongoing stress occurs, seek advice from a veterinarian or qualified behaviour professional."
      }
    ]
  },
 
  // 8. BRUSHING A DOG'S TEETH
  {
    id: 8,
    title: "How to Brush Your Dog's Teeth",
    description: "A step-by-step guide to introducing your dog to a healthy dental-care routine.",
    image: "/images/brush-dog-teeth.jpg",
    category: "Dog Dental Care",
    source: "Chewy",
    sourceUrl: "https://www.chewy.com/education/dog/health-and-wellness/health-wellness-how-to-brush-your-dogs-teeth-live-to-tell-the-tale%22.",
    content: [
      {
        heading: "Why brush your dog's teeth?",
        text: "Regular toothbrushing helps remove plaque and supports healthy teeth and gums. Without proper dental care, dogs can develop gingivitis and periodontal disease."
      },
      {
        heading: "Choose the right supplies",
        text: "Use a soft-bristled toothbrush designed for dogs and toothpaste formulated specifically for pets. Never use human toothpaste."
      },
      {
        heading: "Get your dog comfortable",
        text: "Begin by gently touching your dog's muzzle and allowing it to become familiar with having its mouth handled. Reward calm behaviour with praise."
      },
      {
        heading: "Introduce the toothbrush",
        text: "Let your dog sniff and taste its pet toothpaste. Start with a few gentle brushing movements on the front teeth before gradually working towards the back."
      },
      {
        heading: "Make it a regular habit",
        text: "Daily brushing is ideal when your dog tolerates it. Begin with short sessions and gradually increase the time as your dog becomes comfortable."
      },
      {
        heading: "Do not force the process",
        text: "If your dog becomes uncomfortable or resists strongly, stop and try again gradually. Ask your veterinarian for advice if you notice bleeding, pain or dental problems."
      }
    ]
  },
 
  // 9. REMEMBERING A PET
  {
    id: 9,
    title: "Remembering a Beloved Pet",
    description: "Meaningful ways to celebrate your pet's life and preserve special memories.",
    image: "/images/pet-memorial.jpg",
    category: "Pet Wellbeing",
    source: "Petbarn",
    sourceUrl: "https://www.petbarn.com.au/advice/pet-parents/my-pet-has-died-how-can-i-commemorate-it",
    content: [
      {
        heading: "Grieving the loss of a pet",
        text: "Losing a pet can be deeply painful because pets are important members of our families. Feelings such as sadness, guilt, anger and loneliness are natural responses to loss."
      },
      {
        heading: "Hold a memorial",
        text: "Some families choose to hold a small memorial or funeral to celebrate their pet's life and share favourite memories with people who understood the special bond."
      },
      {
        heading: "Create a memory collection",
        text: "Photographs, videos, favourite toys and other meaningful belongings can help preserve memories of the time spent together."
      },
      {
        heading: "Create a special keepsake",
        text: "A photo frame, memory box, scrapbook or personalised artwork can provide a meaningful way to remember a beloved companion."
      },
      {
        heading: "Give yourself time",
        text: "Everyone experiences grief differently. Take the time you need, talk to people you trust and consider seeking support if the loss feels overwhelming."
      }
    ]
  },
 
  // 10. PET LONELINESS
  {
    id: 10,
    title: "Is Your Pet Lonely?",
    description: "Recognize possible signs of loneliness and discover ways to keep pets engaged.",
    image: "/images/lonely-pet.jpg",
    category: "Pet Behaviour",
    source: "Petbarn",
    sourceUrl: "https://www.petbarn.com.au/advice/dog/dog-exercise-play/is-my-pet-lonely",
    content: [
      {
        heading: "Can pets feel lonely?",
        text: "Dogs and cats need companionship, stimulation and interaction. Spending long periods without attention or enrichment may affect some pets' wellbeing."
      },
      {
        heading: "Possible signs of loneliness",
        text: "Changes in appetite, excessive vocalisation, destructive behaviour, unusual activity levels and changes in toileting habits may indicate stress or other problems."
      },
      {
        heading: "Provide exercise and play",
        text: "Offer activities appropriate for your pet's age and health. Dogs may enjoy walks and games, while cats often benefit from interactive toys and play sessions."
      },
      {
        heading: "Create an interesting environment",
        text: "Provide safe toys, scratching posts, resting areas and activities that encourage natural behaviours. Rotate toys to keep the environment interesting."
      },
      {
        heading: "Consider companionship carefully",
        text: "A second pet may suit some households, but it is not a guaranteed solution. Consider your current pet's personality and introduce any new companion gradually."
      },
      {
        heading: "When to seek help",
        text: "Persistent behavioural changes or signs of separation anxiety should be discussed with a veterinarian or qualified animal behaviour professional."
      }
    ]
  },
 
  // 11. SHOULD PETS SLEEP IN YOUR BED?
  {
    id: 11,
    title: "Should Your Pet Sleep in Your Bed?",
    description: "Explore the possible benefits and considerations of sharing your bed with your dog.",
    image: "/images/pet-sleeping.jpg",
    category: "Pet Lifestyle",
    source: "Petbarn",
    sourceUrl: "https://www.petbarn.com.au/advice/dog/should-i-let-my-pet-sleep-in-my-bed",
    content: [
      {
        heading: "Why do pets sleep with their owners?",
        text: "Many people enjoy sharing their sleeping space with their pets because it provides comfort and companionship."
      },
      {
        heading: "Possible health considerations",
        text: "Pets can carry bacteria, parasites and allergens. Keeping up with veterinary check-ups and appropriate parasite prevention helps reduce potential risks."
      },
      {
        heading: "People who should take extra care",
        text: "Young children, older adults, pregnant people and individuals with weakened immune systems may need additional precautions. People with allergies or asthma should also consider their individual needs."
      },
      {
        heading: "Consider your sleep quality",
        text: "Some pets move, snore or wake during the night. If sharing a bed interrupts your sleep, a comfortable separate sleeping space may be a better option."
      },
      {
        heading: "Create a comfortable sleeping routine",
        text: "Whether your pet sleeps beside you or in its own bed, provide a clean, safe and comfortable place to rest."
      }
    ]
  },
 
  // 12. CAT MEALTIME
  {
    id: 12,
    title: "Making Mealtime More Enjoyable for Cats",
    description: "Discover how your cat's senses and feeding environment influence mealtime.",
    image: "/images/cat-mealtime.jpg",
    category: "Cat Nutrition",
    source: "Petbarn",
    sourceUrl: "https://www.petbarn.com.au/advice/cat/feed-cats-senses-mix-cats-bowl-enjoyable-mealtime",
    content: [
      {
        heading: "A cat's sense of smell",
        text: "Smell plays an important role in how cats explore and respond to food. Familiar and appealing food aromas can encourage interest in mealtime."
      },
      {
        heading: "Taste and food preferences",
        text: "Cats can have individual food preferences. Introduce any new food gradually and choose nutritionally appropriate meals."
      },
      {
        heading: "Make feeding comfortable",
        text: "A suitable feeding bowl and a calm eating area can make mealtimes more comfortable. Some cats prefer shallow, wide dishes."
      },
      {
        heading: "Variety and balanced nutrition",
        text: "Different textures and flavours may make meals more interesting, but variety should never replace a nutritionally complete and balanced diet."
      },
      {
        heading: "Foods to avoid",
        text: "Never offer foods such as chocolate, onions, garlic, grapes, raisins, alcohol or caffeine. Keep human foods and potentially harmful ingredients away from your cat."
      },
      {
        heading: "Make changes carefully",
        text: "Introduce dietary changes gradually and ask your veterinarian about suitable food choices, especially if your cat has allergies or a medical condition."
      }
    ]
  }
];
 
 
export default function PetCareGuide() {
  const [selectedArticle, setSelectedArticle] = useState(null);
 
  if (selectedArticle) {
    return (
      <section className="pet-guide">
        <button
          className="btn btn-outline"
          onClick={() => setSelectedArticle(null)}
        >
          ← Back to PetCare Guide
        </button>
 
        <article className="guide-detail">
          <img
            src={selectedArticle.image}
            alt={selectedArticle.title}
            className="guide-detail-image"
          />
 
          <p className="guide-category">{selectedArticle.category}</p>
          <h1>{selectedArticle.title}</h1>
          <p className="guide-description">
            {selectedArticle.description}
          </p>
 
          {selectedArticle.content.map((section, index) => (
            <section className="guide-article-section" key={index}>
              <h2>{section.heading}</h2>
              <p>{section.text}</p>
            </section>
          ))}
 
          <p className="guide-disclaimer">
            Note: This article provides general educational information.
            It does not replace professional veterinary advice.
            Contact a veterinarian if you have concerns about your pet.
          </p>
        </article>
      </section>
    );
  }
 
  return (
    <section className="pet-guide">
      <div className="guide-header">
        <h1>PetCare Guide</h1>
        <p>Helpful articles to keep your pet healthy and happy.</p>
      </div>
 
      <div className="guide-grid">
        {articles.map((article) => (
          <article className="guide-card" key={article.id}>
            <img
              src={article.image}
              alt={article.title}
              className="guide-card-image"
            />
 
            <div className="guide-card-content">
              <h2>{article.title}</h2>
              <p>{article.description}</p>
 
              <div className="guide-card-footer">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedArticle(article)}
                >
                  Read More
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}