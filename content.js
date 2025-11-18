// Function to add confirmation to update branch buttons
function addConfirmationToUpdateButton() {
  // Find all buttons on the page
  const allButtons = document.querySelectorAll('button');

  allButtons.forEach(button => {
    // Look for buttons with text containing "Update branch"
    const buttonText = button.textContent.trim();

    if (buttonText.toLowerCase().includes('update branch')) {
      // Check if we've already added the listener
      if (button.dataset.confirmAdded) {
        return;
      }

      // Mark as processed
      button.dataset.confirmAdded = 'true';

      // Add click event listener
      button.addEventListener('click', function(event) {
        const confirmed = confirm('Are you sure you want to update the branch?');

        if (!confirmed) {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();
          return false;
        }
      }, true); // Use capture phase to intercept early
    }
  });
}

// Run on page load
addConfirmationToUpdateButton();

// Watch for dynamic content changes (GitHub uses AJAX/React)
const observer = new MutationObserver(function(mutations) {
  addConfirmationToUpdateButton();
});

// Start observing the document for changes
observer.observe(document.body, {
  childList: true,
  subtree: true
});
