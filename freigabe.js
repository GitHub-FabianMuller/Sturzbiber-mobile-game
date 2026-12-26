// Bis zu welchem Level ist das Spiel für Nutzer freigegeben? (1 bis 4)
// Diese Zahl auf dev ändern und dann dev nach production übernehmen.
const FREIGEGEBEN=4;
// Beim Entwickeln (Datei direkt geöffnet, localhost oder Testseite unter /test/ oder sturzbiber-test) sind immer alle Level und die Testknöpfe da.
const ENTWICKLUNG=window.STURZBIBER_DEV===true||location.protocol==='file:'||location.pathname.includes('/test/')||location.hostname.startsWith('sturzbiber-test.')||['localhost','127.0.0.1'].includes(location.hostname);
const LEVEL=ENTWICKLUNG?4:FREIGEGEBEN;
