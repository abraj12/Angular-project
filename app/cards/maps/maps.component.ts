import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-maps',
  standalone: true,
  imports: [],
  templateUrl: './maps.component.html',
  styleUrls: ['./maps.component.css']
})
export class MapsComponent implements OnInit {

  mapUrl: SafeResourceUrl | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    const url =
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28574.79700296869!2d84.41964658361032!3d26.460575722820543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39931ace38b4be2b%3A0xed4849770012e298!2sWard%20No.%2015%2C%20Gopalganj%2C%20Bihar%20841428!5e0!3m2!1sen!2sin!4v1755077943784!5m2!1sen!2sin';

    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
