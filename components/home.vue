<template>
    <div>
        <v-container fluid>
            <v-row>
                <v-col cols=12>
                    <v-container align="left" class="context-box1-new" fluid>                        
                        <div class="context-box1-info">             
                            <h1 class="welcome-title">¡Bienvenido <span class="home-username">{{accountUser.username}} </span>!</h1> 
                            <p class="welcome-text">
                                La plataforma SSR región de Los Lagos es una herramienta para la<br>
                                gestión efectiva de la infomación sobre la cobertura de las redes<br>
                                de agua potable y saneamiento.
                            </p>                          
                        </div>      
                    </v-container>
                </v-col>
                <v-col cols=12 data-aos="fade-right" data-aos-duration="1000">
                    <v-container align="left" class="context-box1-new" fluid>          
                        <div class="context-box1-info context-box2-new">
                            <v-row style="text-align: center;">
                                <v-col sm="12" md="4" style="padding: 0.5rem 1.5rem;" v-for="card in cards" :key="card.id" v-if="user && ((user.institucion !== 'SISS' && user.institucion !== 'DGA' && user.institucion !== 'SEREMI SALUD') && !(user.perfil === 'USUARIO' && user.institucion === '')) || card.id !== 1">   
                                    <v-card :key="card.index" class="home-card"   @click="goComponent(card.component)">
                                        <v-img
                                        height="250"
                                        :src="(card.url)"
                                        class="home-card-img"                                        
                                        ></v-img>
                                        <v-card-title class="home-card-div">
                                            <h5 class="home-card-title">{{(card.name)}}</h5>
                                        </v-card-title>                                            
                                    </v-card>
                                </v-col>
                            </v-row>
                        </div>
                    </v-container>
                </v-col>
            </v-row>
        </v-container>
    </div>
</template>
<script>
export default {
   data() {
        return {
            user: null,
            accountUser:{
               username: '',
               profile: ''
            },  
            cards: [
                { id:1, name: 'Crear registro', component:'', url: '/cards_img/card1.png' },
                { id:2, name: 'Consultar registros existentes', component:'ListadoDatos', url: '/cards_img/card2.png' },
                { id:3, name: 'Ver información geolocalizada', component:'Mapa', url: '/cards_img/card3.png' }
            ]       
        };
    },
    mounted(){
               
        this.user = this.$auth.$storage.getUniversal("user");
        this.accountUser.username = this.$store.state.login.username;

        if(this.$store.state.login.perfil === 'ADMIN' && this.$store.state.login.institucion === ''){
            this.accountUser.profile = this.$store.state.login.perfil;
        }
        else if(this.$store.state.login.perfil === 'ADMIN' && this.$store.state.login.institucion !== ''){
            this.accountUser.profile = this.$store.state.login.perfil + '-' +this.$store.state.login.institucion;
        }
        else{
             this.accountUser.profile = this.$store.state.login.institucion;
        }        
        if(this.accountUser.profile === '' && !this.$store.state.login.username){
            if(this.user.perfil=== 'ADMIN' && this.user.institucion === ''){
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

         if(this.user && this.user.institucion === 'GORE' || this.user.institucion === 'SUBSSR' || this.user.institucion === 'SUBDERE' || (this.user.perfil === 'ADMIN' && this.user.institucion === '')){ 
            this.cards[0].component = 'SelectRegister';
        }
        else if(this.user && this.user.institucion === 'DGA' || this.user.institucion === 'SEREMI SALUD'){
            this.cards[0].component = 'Dato';
        }       
    }, 
    methods:{
        goComponent(val){
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val) 
        }
    },
    //  watch:{   
    //     "$store.state.component.currentComponent": function(component){       
    //         this.$emit('current-component',component) 
    //     }
    // } 
}


</script>

<style lang="scss">
.welcome-title{
  color: $darkBlue;
  font-size: 35px;  
  line-height: 50px;
  letter-spacing: 0em;
  text-align: left;
  margin-bottom: 0.5rem;
  font-weight: 600;
  padding-top: 1rem;
}
.welcome-text{
    font-size: 16px;
    font-weight: 400;
    line-height: 29px;
    letter-spacing: 1.5px;
    text-align: left;
    margin-top: 1rem;

}
.home-username{
    text-transform: uppercase!important;
}
.context-box2-new{
    padding-top: 1.5rem!important;
    
}
.home-card{
    background-color: $darkBlue!important;
    height: 100%;
    transition: transform 0.3s ease-in-out;
    border-radius: 20px!important;
}
.home-card-div{
    background: $darkBlue!important;
    background-color: $darkBlue!important;
}
.v-image__image--cover {
  background-size: auto;
}


.home-card-title{
    color: white;
    font-size: 25px;
    font-weight: 600;
    line-height: 40px;
    letter-spacing: 0em;
    text-align: left;
    white-space: normal;
    word-break: break-word;
}

.home-card:hover{
    transform: scale(1.05);
}

</style>