<script>
    // Adds the clicked character to the display
    function append(char) {
        document.getElementById('display').value += char;
    }

    // Clears the display
    function clearDisplay() {
        document.getElementById('display').value = '';
    }

    // Evaluates the expression in the display
    function calculate() {
        try {
            document.getElementById('display').value = eval(document.getElementById('display').value);
        } catch {
            document.getElementById('display').value = 'Error';
        }
    }
</script>
// ...existing code...