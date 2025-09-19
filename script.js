
    const date = document.querySelector('.date');
    const dob = document.querySelector('#dob');
    const now = document.querySelector('#now');
    const btn = document.querySelector('.calc');
    const btn1 = document.querySelector('.calc1');
    const output = document.querySelector('.output');

    const time = () =>{
      setInterval(() => {
      let d = new Date();
      date.innerHTML = `<h4>${d.toLocaleDateString()}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${d.toLocaleTimeString('en-US', { hour12: true })}</h4>`;
    }, 1000);
    }
    time()

    const getDiffInYMD = (startDate, endDate) => {
      let start = new Date(startDate);
      let end = new Date(endDate);

      let years = end.getFullYear() - start.getFullYear();
      let months = end.getMonth() - start.getMonth();
      let days = end.getDate() - start.getDate();

      if (days < 0) {
        months--;
        const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
        days += prevMonth.getDate();
      }

      if (months < 0) {
        years--;
        months += 12;
      }

      return { years, months, days };
    };

    btn.addEventListener('click', () => {
      if (!dob.value || !now.value) {
        output.innerText = "Please select both dates.";
        return;
      }
      const { years, months, days } = getDiffInYMD(dob.value, now.value);
      output.innerHTML = `
        <strong>Age Difference:</strong><br>
        ${years} years, ${months} months, ${days} days<br>
        You are <b>${years}+</b> years old.
      `;
    });

    const daysCalc = () => {
      if (!dob.value || !now.value) {
        output.innerText = "Please select both dates.";
        return;
      }
      let start = new Date(dob.value);
      let end = new Date(now.value);
      let diff = Math.abs(end - start);
      const days = Math.round(diff / (1000 * 60 * 60 * 24));
      const hours = Math.round(diff / (1000 * 60 * 60));
      const min = Math.round(diff / (1000 * 60));

      output.innerHTML = `
        <strong>Time Difference:</strong><br>
        📅 ${days} days<br>
        ⏱️ ${hours} hours<br>
        🕰️ ${min} minutes
      `;
    };

    btn1.addEventListener('click', daysCalc);
  