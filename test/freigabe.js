// Bis zu welchem Level ist das Spiel für Nutzer freigegeben? (1, 2 oder 3)
// Diese Zahl auf dev ändern und dann dev nach production übernehmen.
const FREIGEGEBEN=2;
// Beim Entwickeln (Datei direkt geöffnet, localhost oder Testseite unter /test/) sind immer alle Level und die Testknöpfe da.
const ENTWICKLUNG=window.STURZBIBER_DEV===true||location.protocol==='file:'||location.pathname.includes('/test/')||['localhost','127.0.0.1'].includes(location.hostname);
const LEVEL=ENTWICKLUNG?3:FREIGEGEBEN;
