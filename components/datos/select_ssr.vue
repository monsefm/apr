<template>   
    <div>
        <v-container fluid>
            <v-row class="content-1" style="padding-bottom:3rem;">                
                <v-col cols=12 md=6>
                    <v-container align="left" class="context-box1-new" fluid>
                        <div class="context-box1-icon">
                             <LogoIcon /> 
                        </div>
                        <div class="context-box1-info">             
                            <h2 class="content-title">Nuevo registro</h2> 
                            <p style="margin-bottom: 0.2rem;" class="subtitle-2 user-subtitle hidden-dato">CÓDIGO SSR: <span class="user-subtitle-detail">SSR00001</span></p> 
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
                    </v-container>
                </v-col>                  
            </v-row>
            <v-row data-aos="fade-right" data-aos-duration="1000">
                <v-col cols=12>
                    <v-container align="center" class="context-box2" fluid>
                            <v-row>
                                <v-col cols=12 class="select-new-box">
                                         <h3 class="select-new-title">¿Cuál es el estado actual del registro que quieres crear?</h3>
                                </v-col> 
                            </v-row>
                            <v-row>  
                                <v-col sm=12 md=6 class="new-card-box1" >
                                    <v-card elevation="3" class="select-new-card" width=295>                                    
                                        <v-card-title class="select-new-card-title" ><h5 color="#F5F5F5" class="select-new-card-title">SSR en<br>nueva instalación</h5></v-card-title>
                                        <v-card-text class="select-new-card-text" ><p>Agrupa todo tipo de proyectos que aún no se formalizan y que en un futuro puedan consolidarse en una SSR para la comunidad.</p></v-card-text>
                                        <v-card-actions>
                                            <v-btn class="select-new-btn" type="outlined" color="primary" @click="selectComponent('Proyecto')">CREAR</v-btn>
                                        </v-card-actions>
                                    </v-card>   
                                    
                                </v-col>   
                                <v-col sm=12 md=6>
                                    <v-card elevation="3" class="select-new-card" width=295>                                    
                                        <v-card-title class="select-new-card-title" ><h5 color="#F5F5F5" class="select-new-card-title">SSR en<br>funcionamiento</h5></v-card-title>
                                        <v-card-text class="select-new-card-text" ><p>Agrupa las SSR que ya se han construido y actualmente se encuentran prestando servicio a la comunidad.</p></v-card-text>
                                        <v-card-actions>
                                            <v-btn class="select-new-btn" type="outlined" color="primary" @click="selectComponent('Dato')">CREAR</v-btn>
                                        </v-card-actions>
                                    </v-card>   
                                    
                                </v-col>                          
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
            breadcrumbs_items: [
                { text: 'Inicio', component: 'Home', disabled: false },
                { text: 'Crear registro', component: 'SelectRegister', disabled: true },               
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
    },
    methods:{
        selectComponent(val) {           
            //Limpiar id proyecto y ssr almacenado
            this.$store.commit("component/putIDProyect", null); 
            this.$store.commit("component/putSSRcode", null); 
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val)           
        },
        goComponent(val){
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val) 
        }
    },
    watch:{   
        "$store.state.component.currentComponent": function(component){           
            this.$emit('current-component',component); 
        }
    }
}


</script>


<style lang="scss" scoped>
.select-new-box{
    margin-top: 3rem;
}

.select-new-card, .select-new-card-title{
    background-color: $darkBlue!important;
    color: white;
}

.new-card-box1{
  display: flex!important;
  justify-content: flex-end!important;
}
.select-new-card-title{
    text-transform: uppercase!important;

}
.select-new-title{
    
    font-family: "Libre Franklin";
    font-size: 25px;
    font-weight: 600;
    line-height: 38px;
    letter-spacing: 1.5px;
    text-align: center;
    color: black;
}
.select-new-card-text{
    color: $lightGrey!important;
    text-align: left;
}
.select-new-btn{
    border: 1px solid $skyBlue;
    background: linear-gradient(0deg, $darkBlue, $darkBlue),
    linear-gradient(0deg, $lightGrey, $lightGrey);
    text-transform: uppercase;
}

@media(max-width: 960px){
   .new-card-box1{       
        justify-content: normal!important;
    }
    .select-new-card{
        margin: auto!important;
    }
    
}

</style>