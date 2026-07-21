<template>
  <div>
    <v-container fluid>
      <v-row class="content-1">
                <v-col cols=12 md="6">
                  <v-container align="left" class="context-box1" fluid>
                    <div class="context-box1-icon">
                      <LogoIcon />
                    </div>
                    <div class="context-box1-info">
                      <h2 class="content-title">Visor cartográfico</h2>
                                    <p style="margin-bottom: 0.2rem;" class="subtitle-2 user-subtitle hidden-dato">APR: <span class="user-subtitle-detail">APR</span></p> 
                                    <p class="subtitle-2 user-subtitle">USUARIO: <span class="user-subtitle-detail">{{accountUser.username}} [{{accountUser.profile}}]</span></p> 
                    </div>
                  </v-container>
                </v-col>
                <v-col cols=12 md=6>
                    <v-container  class="context-box1" fluid>    
                      <div class="breadcrumbs-div">
                          <v-breadcrumbs :items="breadcrumbs_items" class="breadcrumbs">
                            <template v-slot:item="{ item }">
                            <v-breadcrumbs-item
                                @click="goComponent(item.component)"
                                href="#"
                                :disabled="item.disabled"
                            >
                                {{ item.text}}
                            </v-breadcrumbs-item>
                            </template>
                        </v-breadcrumbs>
                      </div> 
                    </v-container>
                </v-col>  
      </v-row>
      <v-row data-aos="fade-right" data-aos-duration="1000">       
        <v-col cols="12" style="background: #F5F5F5!important;">
          <!-- Cuadro Mapa -->
          <v-container align="center" class="context-box2" fluid> 
          <!-- <iframe allowFullScreen style="border: none;" height="750" width="100%" src="http://192.168.100.55:8081/mapstore/#/viewer/leaflet/15"></iframe> -->
          <iframe allowFullScreen style="border: none;" height="750" width="100%" src="https://ssr.goreloslagos.cl:9000/mapstore/#/viewer/leaflet/15"></iframe>
          </v-container>
        </v-col>
      </v-row>
    </v-container>
    
  </div>
</template>

<script>
import LogoIcon from "@/assets/icons/logo_icon";

export default {
  components: {LogoIcon},
  data() {
    return {
      map: null,
      user: null,
            accountUser:{
                username: '',
                profile: ''
      },
      searchTerm: '',
      breadcrumbs_items: [
                { text: 'Inicio', component: 'Home', disabled: false },
                { text: 'Visor cartográfico', component: 'Mapa', disabled: true },               
            ] 
      // content_mapstore: ''
    };
  },
  mounted() { 
    // this.initMapstore();
    this.user = this.$auth.$storage.getUniversal("user");
        this.accountUser.username = this.$store.state.login.username;

        if(this.$store.state.login.perfil === 'ADMIN' && this.$store.state.login.institucion === ''){
            this.accountUser.profile = this.$store.state.login.perfil;
        }
        else if(this.$store.state.login.perfil === 'USUARIO' && this.$store.state.login.institucion === ''){
            this.accountUser.profile = this.$store.state.login.perfil;
            this.cedeus_admin = false;
        }
        else if(this.$store.state.login.perfil === 'ADMIN' && this.$store.state.login.institucion !== ''){
            this.accountUser.profile = this.$store.state.login.perfil + '-' +this.$store.state.login.institucion;
        }
        else{
             this.accountUser.profile = this.$store.state.login.institucion;
        }        
        if(this.accountUser.profile === '' && !this.$store.state.login.username){
            if(this.user.institucion === ''){
                this.accountUser.profile = this.user.perfil;
            }
            else if(this.user.perfil === 'ADMIN' && this.user.institucion !== ''){
                this.accountUser.profile = this.user.perfil + '-' +this.user.institucion;
            }
            else{
                this.accountUser.profile = this.user.institucion;
            }           
            this.accountUser.username = this.user.username;
        }
        // this.initWebMapstore();
  },
  methods: {
    initMapstore(){
       MapStore2.create("container", {
         configUrl: "http://localhost:8080/mapstore/rest/geostore/data/14",
         originalUrl: "http://localhost:8080/mapstore/#/viewer/openlayers/14"       
      });
    } ,
    initWebMapstore(){
      const url = 'http://192.168.192.10:8080/mapstore/#/viewer/openlayers/14';
      fetch(url)
        .then((response) => response.text())
        .then((data) => {
          this.content_mapstore = data;          
        })
        .catch((error) => {
          console.error('Error al obtener el contenido:', error);
        });
    },
    goComponent(val){
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val) 
    }  
  },
};
</script>

<style>
#container {
  position: absolute;
  top: 100px;
  left: 100px;
  right: 100px;
  bottom: 100px;
}

#mapstore2-embedded,
#map,
.fill {
  width: 100%;
  height: 100%;
}


</style>
