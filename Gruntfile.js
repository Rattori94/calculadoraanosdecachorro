module.exports = function(grunt) {

    grunt.initConfig({

        less: {
            development: {
                files: {
                    'dist/css/main.css': 'src/less/main.less'
                }
            }
        }

    });

    grunt.loadNpmTasks('grunt-contrib-less');

    grunt.registerTask('default', ['less']);
};