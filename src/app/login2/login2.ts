import { Component } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login2',
  imports: [
    AvatarModule,
    AvatarGroupModule,
    InputGroupModule,
    InputGroupAddonModule,
    FormsModule
  ],
  templateUrl: './login2.html',
  styleUrl: './login2.css',
})
export class Login2 {
  usuario: string = '';
}
