import { Component } from '@angular/core';
import { AngularFirestore } from '@angular/fire/firestore';
import { observable, Observable } from 'rxjs';
import { Order } from 'src/app/order';


@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss']
})
export class TabsPage {
  itemsOrders:any=[] //Observable<any[]>;
  
  
  constructor(private adb: AngularFirestore) {
   
   
  }

}
