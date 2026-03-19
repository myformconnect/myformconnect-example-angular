import { Component } from '@angular/core';
import { MFC_CONTACT_ACTION, MFC_LEAD_ACTION, MFC_HOME, MFC_DOCS, MFC_GETTING_STARTED, MFC_SIGNUP } from '../mfc';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  mfcHome = MFC_HOME;
  mfcDocs = MFC_DOCS;
  mfcGettingStarted = MFC_GETTING_STARTED;
  mfcSignup = MFC_SIGNUP;
  contactAction = MFC_CONTACT_ACTION;
  leadAction = MFC_LEAD_ACTION;
}
