// Escuta o momento em que o alarme dispara
chrome.alarms.onAlarm.addListener((alarm) => {
  chrome.notifications.create(alarm.name, {
    type: 'basic',
    iconUrl: 'icon.png',
    title: 'Hora do Compromisso!',
    message: `Tarefa: ${alarm.name}`,
    priority: 2,
    requireInteraction: true, // A notificação fica na tela até você clicar
    buttons: [
      { title: '✅ CONCLUÍDO' },
      { title: '⏰ ADIAR 10 MIN' }
    ]
  });
});

// Lógica para os botões da notificação
chrome.notifications.onButtonClicked.addListener((notificationId, buttonIndex) => {
  if (buttonIndex === 0) {
    // Apenas fecha a notificação ao concluir
    chrome.notifications.clear(notificationId);
    console.log("Tarefa concluída!");
  } else if (buttonIndex === 1) {
    // Adia por 10 minutos (10 min * 60 seg * 1000 ms)
    const dezMinutos = Date.now() + 10 * 60 * 1000;
    chrome.alarms.create(notificationId, { when: dezMinutos });
    chrome.notifications.clear(notificationId);
  }
});