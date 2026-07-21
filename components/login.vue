<template>
    <v-container class="login-box" fill-height fluid>
        <v-row align-v="center">
            <v-col cols="12" justify="center" align="center" data-aos="fade-right" data-aos-duration="1000">                
                <v-card class="login-card" width="600">                    
                    <img src="@/assets/icons/logo_new.svg" alt="new_logo" width="85%" />                                
                    <v-card-text>
                        <h3 class="login-title">Log in</h3>
                        <v-container class="login-form-div" >
                            <v-form class="login-form" ref="form">
                                <v-text-field
                                    class="login-input"
                                    v-model="login_data.username"                                
                                    label="Usuario"                                                            
                                    solo                      
                                    required
                                ></v-text-field>
                                <v-text-field
                                    class="login-input"
                                    v-model="login_data.password"                                
                                    label="Password"                                                    
                                    type="password"    
                                    solo                           
                                    required
                                ></v-text-field>
                                <v-row align-v="center" style="margin-top:0.8rem;">
                                    <v-col cols="12"><v-btn class="login-btn"  type="outlined" color="primary" :loading="loader" :disabled="!validarFormulario()" @click.prevent="login">Acceder</v-btn>  </v-col>
                                    <!-- <v-col cols="12"><v-btn class="login-btn2" text @click.prevent="forgetPass">Olvidé mi contraseña</v-btn></v-col>   -->
                                </v-row>                         
                            </v-form>                                           
                        </v-container>                
                    </v-card-text>  
                </v-card>       
            </v-col>
            <v-col cols=12 align="center" class="login-footer">
                <img src="@/static/SSR_Logos.png" alt="new_logo" width="100%" />
            </v-col>
        </v-row>  
        
    </v-container>
</template>

<script>
import Logo from "@/assets/icons/logo_blanco";

export default{ 
    components: {Logo},
    data(){
        return{           
            login_data:{
                username: '',
                password: ''
            },                     
            messageError:[],
            validation: "",
            loader: false          
        }
    }, 
    mounted(){
        this.$store.commit("component/cleanData"); 
    },
    methods:{ 
    
        async login() {              
            this.loader = true;
            var validationError = [];
            this.messageError =  "";  

            if (!this.login_data.username){validationError.push('Usuario requerido');}
            if (!this.login_data.password){validationError.push('Contraseña requerida');}
            // else if(this.login_data.password.length < 8) {
            //     validationError.push('La contraseña debe tener al menos 8 caracteres');
            // }
            
            if(validationError.length === 0){
                try{
                    const response = await this.$auth.loginWith('local', {data: this.login_data}) 
                    // console.log(response.status)
                    if(response.status === 200){                         
                            await this.$auth.setUser({ 
                                id: response.data.user.id,
                                username: response.data.user.username,
                                refresh: response.data.refresh,
                                perfil:response.data.user.perfil,
                                institucion: response.data.user.institucion,
                                municipio: response.data.user.municipio           
                            });

                            this.$store.commit('login/logout');
                            this.$store.commit("login/putToken", response.data.access);
                            this.$store.commit("login/putRefresh", response.data.refresh);
                            this.$store.commit("login/putUsername", response.data.user.username);
                            this.$store.commit("login/putEmail", response.data.user.email);
                            this.$store.commit("login/putPerfil", response.data.user.perfil);
                            this.$store.commit("login/putInstitucion", response.data.user.institucion);
                            this.$store.commit("login/putCodmunicipio", response.data.user.codigo_municipio);
                            this.$store.commit("login/putMunicipio", response.data.user.municipio);
                            this.$store.commit("login/putPrimeracceso", response.data.user.primer_acceso);

                            await this.$auth.strategy.token.set(response.data.access);
                            await this.$auth.strategy.refreshToken.set(response.data.refresh); 
                            await this.$auth.$storage.setUniversal("user", this.$auth.user, true);

                            await this.$router.push("/panel"); 
                    }
                    
                    this.login_data.username = '';
                    this.login_data.password = '';
                }
                catch(error){                                                       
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
                }
               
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
        forgetPass(){
            this.$toast.info('Actualmente esta funcionalidad está en construcción. Será presentada para la siguiente versión.')
            //  this.$router.push("/password"); 
        },
          validarFormulario() {            
            return this.login_data.username && this.login_data.username;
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

body{
  background-color: $darkBlue!important; 
}

.login-box{
    background-color: $darkBlue; 
    position: fixed;          
}
.login-card{
    background-color: transparent!important;  
    box-shadow: none!important;   
    // margin-top: 2rem;   
    margin-bottom: 2rem;
}  

.svg-logo{
    width: auto!important;
    height: auto !important;
    margin-left: 0rem !important;
}


.login-title{
    color: white;  
    font-family: 'Libre Franklin';
    font-size: 32px;
    font-weight: 600;
    line-height: 38px;
    letter-spacing: 1.5px;
    text-align: center;

}
.login-input{
    width: 519px; 
}

.login-btn{
    border: 1px solid $lightGrey;
    background: linear-gradient(0deg, $darkBlue, $darkBlue),
    linear-gradient(0deg, $lightGrey, $lightGrey);
    text-transform: uppercase;
}
.login-btn2{
    border: none;   
    text-transform: uppercase;
    color:$lightGrey;
    font-family: 'Roboto';
    font-style: normal;
    font-weight: 500;
    font-size: 14px;
    line-height: 36px;
}
.theme--light.v-btn.v-btn--disabled {
	color: rgb(255, 255, 255) !important;
}
.theme--light.v-btn.v-btn--disabled.v-btn--has-bg {
	background-color: rgba(0, 0, 0, 0.12) !important;
	color: white !important;
}

.login-footer{
    padding: none!important;
    margin: none!important;
    position: fixed; 
    left: 0;
    bottom: 0;   
    padding-left: 10%;
    padding-right: 10%; 
}
</style>