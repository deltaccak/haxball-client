

    // ------------------------------------
    // 2. FAQ Accordion Functionality
    // ------------------------------------
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(button => {
        button.addEventListener('click', () => {
            const answer = button.nextElementSibling;
            
            // Toggle the 'active' class on the button
            button.classList.toggle('active');

            // Open or close the answer content
            if (answer.style.maxHeight) {
                // Close it
                answer.style.maxHeight = null;
                answer.style.padding = '0 25px'; // Adjust padding to hide it
            } else {
                // Open it
                answer.style.maxHeight = answer.scrollHeight + 30 + "px"; // 30px for top/bottom padding inside p tag
                answer.style.padding = '0 25px'; // Padding is maintained when open
            }
        });
    });
