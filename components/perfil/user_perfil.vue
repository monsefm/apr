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
                            <h2 class="content-title">Perfil</h2> 
                            <p style="margin-bottom: 0.2rem;" class="subtitle-2 user-subtitle hidden-dato">APR: <span class="user-subtitle-detail">APR</span></p> 
                            <p class="subtitle-2 user-subtitle">USUARIO: <span class="user-subtitle-detail ">{{accountUser.username}} [{{accountUser.profile}}]</span></p> 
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
            <v-row  data-aos="fade-right" data-aos-duration="1000">
                <v-col cols=12>
                    <v-container align="center" class="context-box2" fluid>
                        <v-row class="margin-bottom: 2rem;">
                            <v-col cols=12 class="new-proyect-box">
                                <v-alert
                                    border="bottom"
                                    color="#2FAFAF"                                   
                                    type="warning"
                                    icon="mdi-message-alert-outline"
                                    class="new-proyect-alert"
                                >
                                <div class="new-proyect-alert-body ml-3">
                                    <h3 class="new-proyect-alert-title">Sobre el llenado del formulario:</h3>
                                    <p class="new-proyect-alert-text subtitle-1">• Para asegurar la calidad de los datos, los campos se completan automáticamente con mayúsculas.</p>
                                    <p class="new-proyect-alert-text subtitle-1"> • Los campos obligatorios están marcados con *</p>
                                </div>                              
                                </v-alert>
                            </v-col>
                        </v-row>
                        <br><br>                       
                        <v-form class="login-form" ref="form">
                            <v-row>
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-text-field                                
                                        v-model="profile_data.username" 
                                        label="Usuario*"  
                                        class="perfil-label-fix-1"                                                          
                                        outlined          
                                    ></v-text-field>
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-text-field                               
                                        v-model="profile_data.password"                                                                       
                                        label="Password*"                                                    
                                        type="password"    
                                        class="perfil-label-fix-1"
                                        outlined  
                                    ></v-text-field>
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">
                                     <v-text-field                                
                                        v-model="profile_data.email" 
                                        label="Email*"    
                                        class="perfil-label-fix-2" 
                                        outlined 
                                    ></v-text-field>
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-text-field                                
                                        v-model="profile_data.telefono"                                
                                        label="Teléfono"  
                                        class="perfil-label-fix-1"   
                                        outlined 
                                    ></v-text-field>
                                </v-col>
                            </v-row>
                            <v-row align-v="center" style="margin-top:0.8rem;">
                                <v-col cols="12"><v-btn class="profile-btn"  type="outlined" color="primary" @click.prevent="editProfile" :loading="loader" :disabled="!validarFormulario()">Actualizar</v-btn>  </v-col> 
                            </v-row>                         
                        </v-form>   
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
            profile_data:{
                username: '',
                password: '',
                email: '',
                telefono: ''
            },
            old_username: "",
            old_password: "",
            messageError: "",
            loader: false,
            breadcrumbs_items: [
                { text: 'Inicio', component: 'Home', disabled: false },
                { text: 'Perfil', component: 'Perfil', disabled: true },               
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
        this.loadProfile();
    },
    methods:{ 
        
        async loadProfile(){
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
                if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("users/" + this.user.id +"/", header)
                    .then((response) => {

                             this.profile_data.username = response.data.username;
                             this.profile_data.password = "********";
                             this.profile_data.email = response.data.email;
                             this.profile_data.telefono = response.data.telefono;    
                             this.old_username = response.data.username; 
                             this.old_password =   response.data.password;             
                       
                    });      
                }
        },
        async editProfile(){
            this.loader = true;
            var validationError = [];
            this.messageError =  ""; 

            if (!this.profile_data.username){validationError.push('Usuario requerido');}
            if (!this.profile_data.password){validationError.push('Contraseña requerida');}
            // else if(this.profile_data.password.length < 8) {
            //     validationError.push('La contraseña debe tener al menos 8 caracteres');
            // }
            if (!this.profile_data.email){validationError.push('Email requerido');}
            else if(!RegExp("^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+.[a-z]").test(this.profile_data.email.toLowerCase())){
                validationError.push('Debe ingresar un email válido');
            }

            if(validationError.length === 0){
                let header = {
                    headers : {                    
                        'Authorization': this.$auth.strategy.token.get()             
                    }
                }
                if(this.profile_data.password === '********'){
                   this.profile_data.password = this.old_password;
                }

                await this.$axios.put('users/'+  this.user.id + '/',this.profile_data, header)
                .then(response => {
                    if(this.profile_data.username !== this.old_username){
                        //salir de sesión
                        this.$toast.success('El usuario ha sido actualizado exitosamente. Al cambiar tu username tu sesión caducará en breve')
                        setTimeout(() => { this.closeSession()}, 3000)     
                    }
                    else{
                        this.$toast.success('El usuario ha sido actualizado exitosamente')
                    }
                })
                .catch(error => {
                    if (error.response) {
                            this.messageError = this.messageError +  error.response.data.message + '\n' ;                     
                            console.log(error.response.data.message);
                        } else if (error.request) {                       
                            console.log(error.request);
                            this.messageError = this.messageError +  error.response.data.message + '\n';
                        } else {                        
                            console.log('Error', error.message);
                            this.messageError = this.messageError +  error.response.data.message + '\n';
                        }                            
                    this.$toast.error(this.messageError)
                });
                this.loader = false;
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }
               
               this.$toast.error(this.messageError)
            }
        },
        async closeSession(){
            await this.$auth.logout({data: {'refresh': this.$auth.user.refresh}});
            await this.$auth.$storage.removeUniversal("user");  
            this.$store.commit("login/logout");  
            await this.$auth.logout("user");
        },
        validarFormulario() {            
            return this.profile_data.username && this.profile_data.password && this.profile_data.email;
        },
        goComponent(val){
            this.$store.commit("component/changeComponent", val);     
            this.$emit('current-component',val) 
        }  

    },
    watch: {
        login_data: {
            deep: true,
            handler() {
                this.validarFormulario();
            }
        }
    }
}


</script>
<style lang="scss" scoped>
.aviso-box{
    margin-bottom: 2rem;
}
.aviso{
    color: $darkBlue;
}

.profile-btn{
    border: 1px solid $darkBlue;
    background: linear-gradient(0deg, $darkBlue, $darkBlue),
    linear-gradient(0deg, $lightGrey, $lightGrey);
    text-transform: uppercase;
}
.theme--light.v-btn.v-btn--disabled {
	color: rgb(255, 255, 255) !important;
}

.v-btn--disabled { 
  background: transparent !important;
}

.perfil-label-fix-1::v-deep .v-label--active{
   transform: translateX(-25%) translateY(-24px) scale(0.75)!important;
}

.perfil-label-fix-2::v-deep .v-label--active{
   transform: translateX(-28%) translateY(-24px) scale(0.75)!important;
}
</style>

