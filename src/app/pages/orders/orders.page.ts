import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { AngularFirestore } from '@angular/fire/firestore';
import { UtilService } from 'src/app/services/util.service';
import { Observable } from 'rxjs';
import { Order } from 'src/app/order';
import { LocalStorageService } from 'ngx-webstorage';
import { LoginPage } from '../login/login.page';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.page.html',
  styleUrls: ['./orders.page.scss'],
})
export class OrdersPage implements OnInit {
  aucuneCmd:boolean=true;
  seg_id = 1;
  orders: Order[];
  orders2: Order[];
  oldOrders: any;
  dummy = Array(50);
  itemsOrders: Observable<any[]>;
  static order:Order;
  livreurLogin: any;
  
  constructor(
    private router: Router,
    private api: ApiService,
    private util: UtilService,
    private adb: AngularFirestore,
    //private storage: Storage
    //private local: LocalStorageService,
    //private storage:Storage,
    ) {
      this.livreurLogin=this.api.getLivreurLogin();
      console.log(this.livreurLogin);
      
      
      

    // this.getOrders();
    
    if (localStorage.getItem('uid')) {
      this.adb.collection('orders', ref =>
        ref.where('driverId', '==', localStorage.getItem('uid'))).snapshotChanges().subscribe((data: any) => {
          console.log('paylaoddddd----->>>>', data);
          if (data) {
            this.getOrders();
          }
        }, error => {
          console.log(error);
        });
    }
    
   
    /*this.itemsOrders = this.adb.collection('orders').valueChanges();
    console.log(this.itemsOrders)*/

    this.adb.collection('commandes').snapshotChanges()
    .subscribe(admin => {
      this.orders2 = admin.map(item => {
        let uid = item.payload.doc.id;
        let data = item.payload.doc.data();
        return { uid, ...(data as {}) } as unknown as Order;
      });

    console.log(this.orders2);
    this.orders2.forEach(cmd => {
       if(cmd.etat != "fini" && this.livreurLogin == cmd.livreur.email){
         this.aucuneCmd=false;
       }
    });
    })
   
  
    
  }

  ngOnInit() {

  }

  onClick(val) {
    this.seg_id = val;
  }

  getOrders() {
    this.orders = [];
    this.oldOrders = [];
    this.api.getMyOrders(localStorage.getItem('uid')).then((data: any) => {
      this.dummy = [];
      console.log(data);
      if (data) {
        this.orders = [];
        this.oldOrders = [];
        data.forEach(element => {
          element.order = JSON.parse(element.order);
          if (element.status === 'delivered' || element.status === 'cancel' || element.status === 'rejected') {
            this.oldOrders.push(element);
          } else {
            this.orders.push(element);
          }
        });
      }
    }).catch(error => {
      this.dummy = [];
      console.log('eror', error);
    });
  }
  goToOrderDetail(order) {
/*
    const navData: NavigationExtras = {
      queryParams: {
        id: ids
      }
    };

    this.router.navigate(['/order-detail'], navData);*/
    //this.local.store("commandeDetails",order);
    //this.storage.set('commandeDetails',order);
    OrdersPage.order=order;
    console.log(OrdersPage.order);
    this.router.navigate(['/order-detail'])
  }
  getProfilePic(item) {
    return item && item.cover ? item.cover : 'assets/imgs/user.jpg';
  }

  getCurrency() {
    return this.util.getCurrecySymbol();
  }

}
