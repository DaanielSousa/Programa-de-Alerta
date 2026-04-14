document.getElementById('save').addEventListener('click', () => {
  const task = document.getElementById('task').value;
  const timeInput = document.getElementById('time').value;

  if (!task || !timeInput) {
    alert("Por favor, preencha a tarefa e o horário.");
    return;
  }

  const date = new Date(timeInput).getTime();
  const agora = Date.now();

  if (date <= agora) {
    alert("Escolha uma data e hora no futuro!");
    return;
  }

  // Cria o alarme no Chrome usando o nome da tarefa como ID
  chrome.alarms.create(task, { when: date });
  
  alert("Tarefa agendada com sucesso!");
  window.close(); // Fecha o popup automaticamente
});