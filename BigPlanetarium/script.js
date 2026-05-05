// Select the quiz form and result paragraph
const quiz = document.querySelector('#space-quiz'); // Finds the form element with ID "space-quiz"
const result = document.querySelector('#quiz-result'); // Finds the paragraph where results will be shown

// Check that quiz elements exist before running the script
if (quiz && result) { // Only run the code if both elements were found on the page
  quiz.addEventListener('submit', function (event) { // Runs this function when the form is submitted
    event.preventDefault(); // Stops the page from refreshing when the form is submitted

    const formData = new FormData(quiz); // Collects all the form answers into an easy-to-use object

    // Validation: check all questions are answered
    if (!formData.get('q1') || !formData.get('q2')) { // Checks if either question has no answer selected
      result.textContent = 'Please answer all questions before checking your score.'; // Shows warning message
      return; // Stops the rest of the code from running
    }

    let score = 0; // Starts the score at 0

    if (formData.get('q1') === 'correct') { // Checks if question 1 answer is correct
      score++; // Adds 1 point if correct
    }

    if (formData.get('q2') === 'correct') { // Checks if question 2 answer is correct
      score++; // Adds 1 point if correct
    }

    // Accessible result update using aria-live in HTML
    if (score === 2) { // If both answers are correct
      result.textContent = `You scored ${score}/2. Excellent work!`; // Shows success message
    } else { // If one or both answers are wrong
      result.textContent = `You scored ${score}/2. Try reviewing the information and have another go.`; // Shows encouragement message
    }
  });
}