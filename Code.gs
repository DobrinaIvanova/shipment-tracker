/**
 * Автоматично извличане на статус от Спиди
 * Потребител: 1909015
 */
function SPEEDY_STATUS(parcelId) {
  if (!parcelId || parcelId === "") return "";
  
  // Твоите данни за достъп
  const USERNAME = "";
  const PASSWORD = "";
  const url = "https://api.speedy.bg/v1/track";
  
  const payload = {
    "userName": USERNAME,
    "password": PASSWORD,
    "parcels": [{ "id": parcelId.toString() }]
  };
  
  const options = {
    "method": "post",
    "contentType": "application/json",
    "payload": JSON.stringify(payload),
    "muteHttpExceptions": true
  };

  try {
    const response = UrlFetchApp.fetch(url, options);
    const data = JSON.parse(response.getContentText());
    
    // Проверка дали има върнати данни за пратката
    if (data.parcels && data.parcels[0] && data.parcels[0].operations) {
      const operations = data.parcels[0].operations;
      if (operations.length > 0) {
        // Вземаме последната операция (най-новия статус)
        const lastOp = operations[operations.length - 1];
        
        // Ако операцията е тип 30 (Доставена), връщаме директно "Доставена"
        // или описанието от Спиди
        return lastOp.description; 
      }
    }
    return "Няма информация";
    
  } catch (e) {
    return "Грешка при връзка";
  }
}
