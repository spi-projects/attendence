// 1. Data Structure (JavaScript)
const ROLL_LIST = [ "872134" , "872136" , "872140" , "872143" , "872145" , "872152" , "872156" , "872159" , "872165" , "872166" , "872167" , "872169" , "872170" , "872171" , "872174" , "872175" , "872176" , "872177" , "872178" , "872179" , "872182" , "872183" , "872187" , "872190" , "872191" , "872194" , "872195" , "872196" , "872197" , "872198" , "872199" , "872200" , "872202" , "872203" , "872204" , "872205" , "872206" , "872210" , "872212" , "872215" , "872217" , "872218" , "872223" , "872224" , "872225" , "872227" , "872228" , "872231" , "872232" , "872233" , "872235" , "872237" , "872238" , "872240" , "887358" , "887361" , "887366" , "887367" , "887369" , "887370" ];

        // Attendance Tracking: Use a Set for efficient adding/removing and unique present list
        const presentRolls = new Set();
        
        const rollListContainer = document.getElementById('roll-list-container');
        const copyButton = document.getElementById('copy-button');
        const outputTextarea = document.getElementById('output-text');

        // Helper function to update the state of the Copy button
        function updateCopyButtonState() {
            copyButton.disabled = presentRolls.size === 0;
        }

        // 3. Dynamic List Generation & Event Listener
        function generateRollList() {
            rollListContainer.innerHTML = ''; // Clear existing content
            
            ROLL_LIST.forEach(roll => {
                // Create container div
                const itemDiv = document.createElement('div');
                itemDiv.classList.add('roll-item');
                
                // Roll Number display
                const rollSpan = document.createElement('span');
                rollSpan.classList.add('roll-number');
                rollSpan.textContent = roll;
                
                // Checkbox
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.id = `roll-${roll}`;
                
                // 4. Functionality - Attendance Tracking
                checkbox.addEventListener('change', (event) => {
                    if (event.target.checked) {
                        presentRolls.add(roll);
                    } else {
                        presentRolls.delete(roll);
                    }
                    updateCopyButtonState(); // Update button state on every change
                });
                
                itemDiv.appendChild(rollSpan);
                itemDiv.appendChild(checkbox);
                rollListContainer.appendChild(itemDiv);
            });
            
            updateCopyButtonState(); // Initial check for button state
        }
        
        // 4. Functionality - Output Generation
        function generateOutputString() {
            if (presentRolls.size === 0) {
                return "";
            }

            // Get sorted array of present rolls
            const sortedRolls = Array.from(presentRolls).sort();
            
            // Generate the final numbered list string
            let output = sortedRolls.map((roll, index) => {
                return `${index + 1}. ${roll}`;
            }).join('\n');
            
            return output;
        }

        // 4. Functionality - Copy to Clipboard
        async function copyAttendanceList() {
            const outputString = generateOutputString();
            
            // 1. Write the string to the hidden textarea
            outputTextarea.value = outputString;
            
            // 2. Select the text in the textarea
            outputTextarea.select();
            
            // 3. Copy the selected text to the clipboard
            let originalButtonText = copyButton.textContent;
            
            try {
                // Use the modern Clipboard API if available
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(outputString);
                } else {
                    // Fallback using document.execCommand (deprecated but widely supported)
                    document.execCommand('copy');
                }
                
                // 4. Visual Feedback
                copyButton.textContent = 'Copied!';
                copyButton.style.backgroundColor = '#27ae60'; // Success color
                
                setTimeout(() => {
                    copyButton.textContent = originalButtonText;
                    copyButton.style.backgroundColor = '#3498db'; // Reset color
                }, 1500);

            } catch (err) {
                console.error('Failed to copy text: ', err);
                copyButton.textContent = 'Copy Error!';
                copyButton.style.backgroundColor = '#e74c3c'; // Error color
                
                setTimeout(() => {
                    copyButton.textContent = originalButtonText;
                    copyButton.style.backgroundColor = '#3498db'; // Reset color
                }, 2000);
            }
        }

        // Attach event listener to the Copy button
        copyButton.addEventListener('click', copyAttendanceList);
        
        // Initialize the application
        window.onload = generateRollList;