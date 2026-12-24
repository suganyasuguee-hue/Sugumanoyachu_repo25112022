const browserVersion = 'Chrome'; // Declare a global variable
function getBrowserVersion() 
{
    var browserVersion = 'Firefox'; // Declare a local variable using 'var'
    console.log(browserVersion);

    if (browserVersion === 'Chrome') {
        console.log('Browser is Chrome');
    } else {
        console.log('Browser is not Chrome');
    }
}

getBrowserVersion();
