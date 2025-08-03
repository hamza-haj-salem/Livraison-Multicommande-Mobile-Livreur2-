import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/firestore';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Livreur } from 'src/app/livreur';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import { Camera, CameraOptions, DestinationType } from '@ionic-native/camera/ngx'; 
@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.page.html',
  styleUrls: ['./edit-profile.page.scss'],
})
export class EditProfilePage implements OnInit {
  image = 'assets/imgs/placeholder-image.png';
 

  email: any = '';
  phone: any = '';
  name: any = '';
  descriptions: any = '';
  coverImage: any = '';
  livreurEnCour: Livreur;
  constructor(
    private api: ApiService,
    private util: UtilService,
   
    private camera: Camera,
  ) {
    this.livreurEnCour = this.api.getLivreurEnCour();
   
  }

  async addPhoto(source: string) {
    if (source === 'camera') {
      console.log('camera');
      const cameraPhoto = await this.openCamera();
      this.image = 'data:image/jpg;base64,' + cameraPhoto;
    } else {
      console.log('library');
      const libraryImage = await this.openLibrary();
      this.image = 'data:image/jpg;base64,' + libraryImage;
    }
  }
  async openCamera() {
    /*
    const options: CameraOptions = {
      quality: 100,
      destinationType: this.camera.DestinationType.DATA_URL,
      encodingType: this.camera.EncodingType.JPEG,
      mediaType: this.camera.MediaType.PICTURE,
      targetWidth: 1000,
      targetHeight: 1000,
      sourceType: this.camera.PictureSourceType.CAMERA
    };
    return await this.camera.getPicture(options);
    */
   this.camera.getPicture({
    sourceType: this.camera.PictureSourceType.CAMERA ,
    destinationType: this.camera.DestinationType.FILE_URI
   }).then( (res)=>{
    this.image=res;
   }).catch( e=>{console.log(e);})
  }
  async openLibrary() {
    /*
    const options: CameraOptions = {
      quality: 100,
      destinationType: this.camera.DestinationType.DATA_URL,
      encodingType: this.camera.EncodingType.JPEG,
      mediaType: this.camera.MediaType.PICTURE,
      targetWidth: 1000,
      targetHeight: 1000,
      sourceType: this.camera.PictureSourceType.PHOTOLIBRARY
    };
    return await this.camera.getPicture(options);
    */
    this.camera.getPicture({
      sourceType: this.camera.PictureSourceType.PHOTOLIBRARY,
      destinationType: this.camera.DestinationType.DATA_URL
    }).then( (res)=>{
      this.image = 'data:image/jpg;base64,' + res
     }).catch( e=>{console.log(e);})
  }

  updateLivreurFb(l: any): void {
    console.log(l);
    this.api.updateLivreurFb(l);
  }

  ngOnInit() {
    this.getProfile();

  }

  getProfile() {
    this.api.getProfile(localStorage.getItem('uid')).then((data) => {
      console.log(data);
      if (data) {
        this.name = data.fullname;
        this.descriptions = data.descriptions;
        this.email = data.email;
        this.phone = data.phone;
        this.coverImage = data.coverImage;
      }
    }).catch(error => {
      console.log(error);
      this.util.errorToast(this.util.translate('Something went wrong'));
    });
  }
  save() {
    if (this.email === '' || this.descriptions === '' || this.phone === '' || this.name === '') {
      this.util.errorToast('All Fields are required');
      return false;

    }
  }
}
