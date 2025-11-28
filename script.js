// Perspective Challenge Demo Data
const demoTopics = {
    coffee: {
        yourView: "Coffee is superior to tea",
        yourArgument: "Coffee provides a stronger, more immediate energy boost and has a richer, more complex flavor profile that enhances productivity and focus throughout the day.",
        counterArgument: "Tea offers a gentler, more sustained energy release without the crash associated with coffee. The ritual of tea preparation promotes mindfulness and relaxation, while the variety of tea types provides nuanced flavors and health benefits like antioxidants. Tea's lower caffeine content makes it more suitable for regular consumption without dependency or jitters."
    },
    books: {
        yourView: "Physical books are better than e-books",
        yourArgument: "Physical books provide a tactile reading experience, don't strain your eyes with screen time, and create a personal library that serves as both decoration and knowledge repository. The smell and feel of paper enhance the reading experience.",
        counterArgument: "E-books offer unparalleled convenience with thousands of titles in a single device, adjustable font sizes for accessibility, built-in dictionaries, and the ability to read in any lighting condition. They're more environmentally sustainable, take up no physical space, and often cost less. E-books democratize access to literature, especially for those in remote areas or with limited storage space."
    },
    exercise: {
        yourView: "Morning exercise is more effective",
        yourArgument: "Morning workouts kickstart your metabolism for the entire day, provide natural energy, and ensure you complete your exercise before daily obligations can interfere. The discipline of early morning exercise builds mental fortitude and sets a positive tone for the day.",
        counterArgument: "Evening exercise aligns better with your body's natural circadian rhythms, when core temperature and muscle strength peak. It provides an effective way to decompress from work stress, improves sleep quality when done 2-3 hours before bed, and allows for better performance since you're fully awake and fueled. Evening workouts can also be more social and consistent since morning schedules are often unpredictable."
    },
    music: {
        yourView: "Live music is superior to recorded music",
        yourArgument: "Live performances create an irreplaceable connection between artist and audience, with unique moments, improvisation, and the shared energy of the crowd. The acoustic experience of live instruments and vocals in a venue cannot be replicated, creating memories that last a lifetime.",
        counterArgument: "Recorded music offers perfect sound quality, consistency, and the ability to experience music exactly as the artist intended it. It's accessible anytime, anywhere, and allows for repeated listening to appreciate subtle details. Recorded music democratizes access to all artists regardless of location or financial means, preserves performances for future generations, and enables artists to reach global audiences without the environmental and financial costs of touring."
    }
};

// Handle topic selection
document.getElementById('topic-select').addEventListener('change', function(e) {
    const topic = e.target.value;
    const demoContent = document.getElementById('demo-content');
    
    if (topic && demoTopics[topic]) {
        const data = demoTopics[topic];
        document.getElementById('demo-your-view').textContent = `Your View: ${data.yourView}`;
        document.getElementById('demo-your-argument').textContent = data.yourArgument;
        document.getElementById('demo-counter-argument').textContent = data.counterArgument;
        demoContent.style.display = 'block';
        
        // Smooth scroll to demo content
        demoContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        demoContent.style.display = 'none';
    }
});

// Handle sign-up form submission
document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    
    // Privacy-focused: Just show a message, don't actually send data
    alert('Thank you for your interest! We respect your privacy and will not store or share your email. This is a demo - in a real implementation, you would be redirected to a secure sign-up process.');
    
    // Reset form
    this.reset();
});

