export const checkHeading=(str)=>{
        return /^(\*)(\*)(.*)\*$/.test(str)
    }

    export const repalceHeadingStars=(str)=>{
        return str.replace(/^(\*)(\*)|(\*)$/g,'')
    }