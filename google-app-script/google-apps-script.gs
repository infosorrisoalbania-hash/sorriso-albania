const SPREADSHEET_ID="YOUR_SPREADSHEET_ID";
const SHEET_NAME="Richieste";
const DRIVE_FOLDER_ID="YOUR_DRIVE_FOLDER_ID";

function doPost(e){
  try{
    const data=JSON.parse(e.postData.contents);
    const sheet=SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    if(!sheet)throw new Error("Foglio non trovato");
    let fileUrl="";
    if(data.base64File&&data.fileName&&data.fileMimeType){
      const bytes=Utilities.base64Decode(data.base64File);
      const blob=Utilities.newBlob(bytes,data.fileMimeType,data.fileName);
      fileUrl=DriveApp.getFolderById(DRIVE_FOLDER_ID).createFile(blob).getUrl();
    }
    sheet.appendRow([data.submittedAt||new Date().toISOString(),data.source||"website",data.nome||"",data.cognome||"",data.telefono||"",data.email||"",data.eta||"",data.residenza||"",data.trattamento||"",data.preferenzaContatto||"",data.periodoViaggio||"",data.disponibilitaOraria||"",data.messaggio||"",data.privacyConsent===true?"Sì":"No",data.marketingConsent===true?"Sì":"No",fileUrl,data.pageUrl||"",data.utmSource||"",data.utmMedium||"",data.utmCampaign||"","Nuova",""]);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  }catch(err){
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}