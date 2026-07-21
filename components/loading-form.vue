<template>
    <div class="context-box-loading">
         <v-row v-if="loader_data">
            <v-col cols=12>
                <v-skeleton-loader
                    :loading="loader_data"     
                    type="image" 
                    class="loading-img"
                ></v-skeleton-loader>
            </v-col>
            <v-col cols=6>
                <v-skeleton-loader
                    :loading="loader_data"     
                    type="text, text, text, text"  
                    class="loading-height"                       
                ></v-skeleton-loader>
            </v-col>
            <v-col cols=6>
                <v-skeleton-loader
                    :loading="loader_data"     
                    type="text, text, text, text" 
                    class="loading-height"                        
                ></v-skeleton-loader>
            </v-col>
            <v-col sm="12" align="center">  
                <v-skeleton-loader
                    :loading="loader_data"     
                    type="button" 
                    class="loading-buttons"
                ></v-skeleton-loader>
            </v-col>
        </v-row>
    </div>
</template>

<script>
export default {
   props:{        
        loader_data:{type:Boolean, default:null}            
    }, 
}
</script>

<style lang="scss">

.loading-img .v-skeleton-loader__image {
	height: 130px;
	border-radius: 0;
}

.loading-height .v-skeleton-loader__text{
    height: 40px;
    margin-bottom: 1.3rem;
}


.loading-buttons .v-skeleton-loader__button {
  border-radius: 4px;
  height: 36px;
  width: 200px;
  margin: auto 1rem;
  
}
</style>