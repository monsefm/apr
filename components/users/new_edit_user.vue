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
                            <h2 class="content-title">{{title_component}}</h2> 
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
                        <v-row>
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
                         <br>
                        <!-- <v-container class="aviso-box">
                            <h4 class="aviso">*** Los datos obligatorios son señalados con un (*), por lo que no deben quedar vacíos. ***</h4>
                        </v-container> -->
                        <v-form class="login-form" ref="form">
                            <v-row>
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-text-field                                
                                        v-model="user_data.username"  
                                        label="Usuario*" 
                                        class="user-label-fix-1"                                                           
                                        outlined          
                                    ></v-text-field>
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-text-field                               
                                        v-model="user_data.password"                                                                        
                                        label="Password*"                                                    
                                        type="password"  
                                        class="user-label-fix-1"  
                                        outlined  
                                    ></v-text-field>
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">
                                     <v-text-field                                
                                        v-model="user_data.email"     
                                        label="Email*" 
                                        class="user-label-fix-2"    
                                        outlined 
                                    ></v-text-field>
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-text-field                                
                                        v-model="user_data.telefono"                                
                                        label="Teléfono" 
                                        class="user-label-fix-1"    
                                        outlined 
                                    ></v-text-field>
                                </v-col>
                                <v-col sm="12" md="6" class="col-form-space">
                                    <v-select
                                        v-model="user_data.perfil"
                                        :items="items_perfil"
                                        label="Perfil"
                                        item-text="text"
                                        item-value="value"
                                        class="user-label-fix-3"
                                        outlined
                                        >
                                        <template v-slot:item="{ item }">
                                            <div style="color: #000000!important;">{{ item.text }}</div>
                                        </template>
                                    </v-select>
                                </v-col>
                                 <v-col sm="12" md="6" class="col-form-space">
                                    <v-select
                                        v-model="user_data.institucion"
                                        :items="items_institucion"
                                        label="Institución"
                                        item-text="text"
                                        item-value="value"
                                        class="user-label-fix-1"
                                        outlined
                                        >
                                        <template v-slot:item="{ item }">
                                            <div style="color: #000000!important;">{{ item.text }}</div>
                                        </template>
                                    </v-select>
                                </v-col>
                                 <v-col sm="12" md="6" class="col-form-space">
                                     <v-select
                                        v-model="user_data.municipio"
                                        :items="items_municipio"
                                        label="Municipio"
                                        item-text="text"
                                        item-value="value"
                                        class="user-label-fix-1"
                                        outlined
                                        >
                                        <template v-slot:item="{ item }">
                                            <div style="color: #000000!important;">{{ item.text }}</div>
                                        </template>
                                    </v-select>                                    
                                </v-col>
                                <v-col sm="12" md="6" v-if="!$store.state.component.id" style="visibility:hidden;" class="col-form-space">
                                     <v-checkbox
                                        v-model="sendEmail"
                                        label="Enviar email"
                                        ></v-checkbox>
                                </v-col>
                                
                            </v-row>
                            <v-row align-v="center" style="margin-top:0.8rem;">
                                <v-col cols="12">
                                    <v-btn  type="outlined" color="link" @click.prevent="volver">Volver</v-btn>
                                    <v-btn v-if="!$store.state.component.id" class="new-btn"  color="success" @click.prevent="insertUser(0)" :loading="loader" :disabled="!validarFormulario()">Guardar</v-btn>
                                    <v-btn v-if="!$store.state.component.id" class="profile-btn"  color="primary" @click.prevent="insertUser(1)" :loading="loader" :disabled="!validarFormulario()">Guardar e ingresar otro</v-btn>
                                    <v-btn v-if="$store.state.component.id" class="profile-btn"  color="primary" @click.prevent="editUser" :loading="loader" :disabled="!validarFormulario()">Actualizar</v-btn>
                                </v-col> 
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
import nuxtConfig from '~/nuxt.config';

export default {
  components: {LogoIcon},
   data() {
        return {
            user: null,
            accountUser:{
                username: '',
                profile: ''
            },
            id: this.$store.state.component.id,
            user_data:{
                username: null,
                password: null,
                email: null,
                telefono: null,
                perfil: "USUARIO",
                institucion: null,
                municipio: null
            },           
            messageError: "",
            sendEmail: true,
            items_perfil: [{text: 'ADMIN', value: 'ADMIN'}, {text: 'USUARIO', value: 'USUARIO'}],
            items_institucion:[
                {text: 'DGA', value: 'DGA'},                
                {text: 'GORE', value: 'GORE'},
                {text: 'SEREMI SALUD', value: 'SEREMI SALUD'},
                {text: 'SISS', value: 'SISS'},
                {text: 'SUBDERE', value: 'SUBDERE'},
                {text: 'SUBSSR', value: 'SUBSSR'},
                {text: 'SIN INSTITUCION', value: ''}
            ],
            items_municipio:[{text: 'LOS LAGOS', value: 'LOS LAGOS'}, {text: 'SIN MUNICIPIO', value: ''}],
            loader: false,
            title_component: (this.$store.state.component.id === null || this.$store.state.component.id === '')?"Nuevo usuario":"Editar usuario", 
            old_username: "",
            old_password: "",
            old_perfil: "",
            breadcrumbs_items: [
                { text: 'Inicio', component: 'Home', disabled: false },
                { text: 'Gestión de usuarios', component: 'GestorUsers', disabled: false },
                { text: 'Nuevo usuario', component: 'userNewEdit', disabled: true }  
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
        if(this.id && this.id > 0){
            this.breadcrumbs_items[2].text = 'Editar usuario';
            this.loadUser();
        }
        
    },
    methods:{ 
        async insertUser(opt){   
            this.loader = true;         
            var validationError = [];
            this.messageError =  ""; 

            if (!this.user_data.username){validationError.push('Usuario requerido');}
            if (!this.user_data.password){validationError.push('Contraseña requerida');}
            // else if(this.user_data.password.length < 8) {
            //     validationError.push('La contraseña debe tener al menos 8 caracteres');
            // }
            if (!this.user_data.email){validationError.push('Email requerido');}
            else if(!RegExp("^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+.[a-z]").test(this.user_data.email.toLowerCase())){
                validationError.push('Debe ingresar un email válido');
            }

            if(validationError.length === 0){
                let header = {
                    headers : {                    
                        'Authorization': this.$auth.strategy.token.get()             
                    }
                }
                await this.$axios.post('users/',this.user_data, header)
                .then(response => {
                    
                    this.loader = false;
                    this.$toast.success('El usuario ha sido ingresado exitosamente')
                    if(opt === 0){
                        setTimeout(() => { this.volver()}, 1800);                       
                    }

                    this.user_data.username = null;
                    this.user_data.password = null;
                    this.user_data.telefono = null;
                    this.user_data.perfil = 'USUARIO';
                    this.user_data.institucion = null;
                    this.user_data.municipio = null;  
                    this.user_data.email = null;                     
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
                    this.loader = false;                           
                    this.$toast.error(this.messageError)
                });
            }
            else{
                var space = '\n';
                for(var i=0; i<validationError.length; i++){
                    if(i === validationError.length-1 ){space='';}
                    this.messageError = this.messageError + validationError[i]+space;
                }
               
               this.loader = false;
               this.$toast.error(this.messageError)
            }
            
        },   
        async loadUser(){
             let header = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    }
                }
                if (this.$auth.loggedIn !== null) {
                    await this.$axios.get("users/" + this.id +"/", header)
                    .then((response) => {
                             this.id = response.data.id
                             this.user_data.username = response.data.username;
                             this.user_data.password = "********";
                             this.user_data.email = response.data.email;
                             this.user_data.telefono = response.data.telefono;                            
                             this.user_data.perfil = response.data.perfil;
                             this.user_data.institucion = (response.data.institucion === null)?'':response.data.institucion;
                             this.user_data.municipio = (response.data.municipio === null)?'':response.data.municipio;          
                             this.old_username = response.data.username; 
                             this.old_password =   response.data.password;   
                             this.old_perfil = response.data.perfil;         
                       
                    });      
                }
        },
        async editUser(){
            var validationError = [];
            this.messageError =  ""; 

            if (!this.user_data.username){validationError.push('Usuario requerido');}
            if (!this.user_data.password){validationError.push('Contraseña requerida');}
            // else if(this.user_data.password.length < 8) {
            //     validationError.push('La contraseña debe tener al menos 8 caracteres');
            // }
            if (!this.user_data.email){validationError.push('Email requerido');}
            else if(!RegExp("^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+.[a-z]").test(this.user_data.email.toLowerCase())){
                validationError.push('Debe ingresar un email válido');
            }

            if(validationError.length === 0){
                let header = {
                    headers : {                    
                        'Authorization': this.$auth.strategy.token.get()             
                    }
                }
                if(this.user_data.password === '********'){
                    // console.log(this.user_data.password)
                    this.user_data.password = this.old_password;
                }

                await this.$axios.put('users/'+  this.id + '/',this.user_data, header)
                .then(response => {
                    if(this.id === this.user.id && (this.user_data.username !== this.old_username || this.user_data.perfil !== this.old_perfil)){
                        //salir de sesión
                        this.$toast.success('El usuario ha sido actualizado exitosamente. Al cambiar el username y/o perfil tu sesión caducará en breve')
                        setTimeout(() => { this.closeSession()}, 2000)     
                    }
                    else{
                        this.$toast.success('El usuario ha sido actualizado exitosamente')
                        setTimeout(() => { this.volver()}, 1800) 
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
        volver(){
            this.$store.commit("component/changeComponent", 'GestorUsers');  
        },
        validarFormulario() {            
            return this.user_data.username && this.user_data.password && this.user_data.email;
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
<style lang="scss">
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

.v-btn--disabled { 
  background: transparent !important;
}

.user-label-fix-1 .v-label--active{
   transform: translateX(-25%) translateY(-24px) scale(0.75)!important;
}

.user-label-fix-2 .v-label--active{
   transform: translateX(-28%) translateY(-24px) scale(0.75)!important;
}

.user-label-fix-3 .v-label--active{
   transform: translateX(-30%) translateY(-24px) scale(0.75)!important;
}




</style>

