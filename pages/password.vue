<template>
    <v-container class="pass-box" fill-height fluid>
        <v-row align-v="center">
            <v-col cols="12" justify="center" align="center" data-aos="fade-right" data-aos-duration="1000">                
                <v-card class="pass-card" width="600"  >                    
                    <Logo />
                </v-card>  
                <v-card-text>
                    <h3 class="pass-title">¿Olvidaste tu contraseña?</h3>
                    <p class="pass-text">Favor de ingresar el usuario para restablecer contraseña</p>
                    <v-container>
                        <v-form class="pass-form" ref="form">
                            <v-text-field
                                class="pass-input"
                                v-model="username"                                
                                label="Usuario"                                                            
                                solo                      
                                required
                            ></v-text-field>                                                                                  
                            <v-row class="pass-btn-box" align-v="center" style="margin-top:0.8rem;">
                                <v-col sm="12" md="6"><v-btn class="pass-btn"  type="outlined" color="primary" @click.prevent="enviar" :disabled="!validarFormulario()">Enviar</v-btn></v-col>  
                                <v-col sm="12" md="6"><v-btn class="pass-btn"  type="outlined" color="primary" @click.prevent="volver">Volver</v-btn></v-col>                             
                            </v-row>                         
                        </v-form>                                           
                    </v-container>                
                </v-card-text>       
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
            username: '',           
            messageError:[]       
        }
    },   
    methods:{ 
      
        enviar() {            
            this.messageError =  "";        

            if (!this.username){this.messageError = 'Usuario requerido';}
           
            if(this.messageError.length === 0){
                this.$toast.info('Actualmente esta funcionalidad está en construcción')
            }
            else{               
               this.$toast.error(this.messageError)
            }                     
        },
        volver(){
            this.$router.push("/");
        },
        validarFormulario() {            
            return this.username;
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

// <style lang="scss" scoped>
// .pass-box{
//     background-color: $darkBlue; 
//     position: fixed;        
// }
// .pass-card{
//     background-color: transparent!important;  
//     box-shadow: none!important;    
// } 

// .svg-logo{
//     width: auto!important;
//     height: auto !important;
//     margin-left: 0rem !important;
// }
// .pass-title{
//     color: white;  
//     font-family: 'Libre Franklin';
//     font-size: 32px;
//     font-weight: 600;
//     line-height: 38px;
//     letter-spacing: 1.5px;
//     text-align: center;

// }
// .pass-text{
//     color: white;  
//     font-family: 'Libre Franklin';
//     font-size: 18px;
//     font-weight: 400;
//     line-height: 38px;
//     letter-spacing: 1.5px;
//     text-align: center;
//     margin-top: 1rem;
//     margin-bottom: 1rem; 
// }

// .pass-input{
//     width: 519px;   
// }

// .pass-btn-box{
//    width: 519px;    
// }

// .pass-btn{
//     border: 1px solid $lightGrey;
//     background: linear-gradient(0deg, $darkBlue, $darkBlue),
//     linear-gradient(0deg, $lightGrey, $lightGrey);
//     text-transform: uppercase;
// }

// .v-btn--disabled { 
//   background: transparent !important;
// }

// </style>


