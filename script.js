const form = document.getElementById('bmiForm');
const result = document.getElementById('result');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const height = parseFloat(document.getElementById('height').value);
  const weight = parseFloat(document.getElementById('weight').value);
  const age = parseFloat(document.getElementById('age').value);

  if (!height || !weight || !age || height <= 0 || weight <= 0 || age <= 0) {
    result.innerHTML = '<span class="error">❌ Please enter valid positive values for all fields.</span>';
    return;
  }

  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
  let category = '';
  let emoji = '';
  let healthInfo = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    emoji = '🔵';
    healthInfo = 'You may need to gain weight. Focus on a balanced diet with adequate calories and nutrients. Consult a healthcare provider if needed.';
  } else if (bmi < 25) {
    category = 'Normal Weight';
    emoji = '🟢';
    healthInfo = 'Excellent! Maintain your weight with regular exercise and a balanced diet.';
  } else if (bmi < 30) {
    category = 'Overweight';
    emoji = '🟠';
    healthInfo = 'Consider increasing physical activity and reviewing your diet. Losing 5-10% of body weight can improve health.';
  } else {
    category = 'Obese';
    emoji = '🔴';
    healthInfo = 'Consult with a healthcare provider. Lifestyle changes including diet and exercise are recommended. Small changes can make a big difference.';
  }

  let ageNote = '';
  if (age < 18) {
    ageNote = '<br><em>⚠️ For children and teens, BMI interpretation differs. Consult a pediatrician for accurate assessment.</em>';
  } else if (age >= 65) {
    ageNote = '<br><em>⚠️ For seniors, muscle mass matters. A higher BMI may be acceptable. Consult your doctor.</em>';
  }

  result.innerHTML = `
    <div class="result-value">BMI: ${bmi}</div>
    <div class="result-category"><strong>${emoji} ${category}</strong></div>
    <div class="result-info">
      <strong>💡 Health Insights:</strong> ${healthInfo}${ageNote}
    </div>
    <div class="bmi-guide">
      <strong>📊 BMI Categories:</strong>
      <ul>
        <li>Underweight: BMI &lt; 18.5</li>
        <li>Normal Weight: BMI 18.5 - 24.9</li>
        <li>Overweight: BMI 25 - 29.9</li>
        <li>Obese: BMI ≥ 30</li>
      </ul>
    </div>
  `;
});
