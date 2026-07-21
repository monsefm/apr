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
                            <h2 class="content-title">Tutoriales</h2> 
                            <p style="margin-bottom: 0.2rem;" class="subtitle-2 user-subtitle hidden-dato">APR: <span class="user-subtitle-detail">APR</span></p> 
                            <p class="subtitle-2 user-subtitle">USUARIO: <span class="user-subtitle-detail">{{accountUser.username}} [{{accountUser.profile}}]</span></p> 
                        </div>      
                    </v-container>
                </v-col>
                <v-col cols=12 md=6>
                    <v-container align="right" class="context-box1" fluid>   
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
                         <div class="context-box1-info context-box1-info2">  
                            <v-text-field label="Buscar" v-model="searchTerm" class="context-box1-input hidden-dato" >
                                <v-icon slot="prepend" color="green" >mdi-magnify</v-icon>                                                             
                            </v-text-field>                          
                        </div> 
                    </v-container>                   
                </v-col>                
                <!-- <v-col cols=12 md="6" class="context-box1-search">
                    <v-container align="right" class="context-box1" fluid>                       
                        <div class="context-box1-info context-box1-info2">  
                            <v-text-field label="Buscar" v-model="searchTerm" class="context-box1-input hidden-dato" >
                                <v-icon slot="prepend" color="green" >mdi-magnify</v-icon>                                                             
                            </v-text-field>                          
                        </div>      
                    </v-container>
                </v-col> -->
            </v-row>
            <v-row data-aos="fade-right" data-aos-duration="1000">
                <v-col cols=12>
                    <v-container align="center" class="context-box2" fluid>
                        <p>Esta sección está reservada para futuros documentos o material audiovisual para mostrar al usuario como funciona la plataforma.</p>
                        <br>
                        <v-row>
                            <v-col cols=12><v-btn  class="tutorial-btn step-btn"  color="success" @click="startbtnTour" block>Iniciar Tour</v-btn></v-col>
                            <v-col cols=12><v-btn  class="tutorial-btn proy-btn"  color="primary" href="docs/MANUAL VISOR CARTOGRÁFICO.pdf" download="Manual_visor_cartografico.pdf" block>Manual Usuario Visor Cartográfico</v-btn></v-col>
                            <v-col cols=12><v-btn  class="tutorial-btn proy-btn"  color="primary" href="docs/MANUAL APLICATIVO.pdf" download="Manual_aplicativo.pdf" block>Manual Usuario WebAPP SSR LOS LAGOS</v-btn></v-col>
                        </v-row>
                    </v-container>
                </v-col>
            </v-row>
        </v-container>           
    </div>
</template>


<script>
import LogoIcon from "@/assets/icons/logo_icon"

export default {
  components: {LogoIcon},
   data() {
        return {
            user: null,
            accountUser:{
                username: '',
                profile: ''
            }, 
            searchTerm: '',
            breadcrumbs_items: [
                { text: 'Inicio', component: 'Home', disabled: false },
                { text: 'Tutoriales', component: 'Tutorial', disabled: true },               
            ] 
        };
    },
    mounted(){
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
       
    },
    methods:{
        startbtnTour() {
           this.$tours['myTour'].start();
        },
        goComponent(val){
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val) 
        }  
    
    }
}


</script>

<style lang="scss">
.tutorial-btn {
  white-space: normal!important;
  text-align: center;
  padding: 10px 8px!important;
  height: auto!important;
}
.tutorial-btn .v-btn__content {	
	flex: content!important;
}

</style>


