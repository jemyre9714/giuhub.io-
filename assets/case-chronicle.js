export {rulings,partyNames} from './js/models/Rulings.js';
import {installCaseChronicle as mount} from './js/views/ChronicleView.js';
export function installCaseChronicle(){window.openCaseChronicle=mount()}
