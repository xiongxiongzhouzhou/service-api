import { getCompany } from '../../cache/Companies';
import ErrorCodes from '../../errors/ErrorCodes';
const {
  IoTDataPlaneClient,GetThingShadowCommand,UpdateThingShadowCommand,DeleteThingShadowCommand,PublishCommand
} = require("@aws-sdk/client-iot-data-plane");
const {
  IoTClient,DeleteThingCommand,ListThingsInThingGroupCommand
} = require("@aws-sdk/client-iot");
// const AWS = require('aws-sdk');

class CommunicateWithAwsIotService {
  static async communicateWithAwsIot(params, company_id, type) {
    return new Promise(async (resolve, reject) => {
      // get company data from cache else set in cache  
      const company = await getCompany(company_id).then(result => {
        return (result);
      }).catch((error) => {
        reject(error);
      });
      if (!company) {
        const err = ErrorCodes['000001'];
        reject(err);
      }
      const iotendpoint = `https://iot.${company.aws_region}.amazonaws.com`;
      // const iotdata = new AWS.IotData({
      //   endpoint: company.aws_iot_end_point,
      //   region: company.aws_region,
      //   accessKeyId: company.aws_iam_access_key,
      //   secretAccessKey: company.aws_iam_access_secret,
      // });
      // const iot = new AWS.Iot({
      //   endpoint: iotendpoint,
      //   region: company.aws_region,
      //   accessKeyId: company.aws_iam_access_key,
      //   secretAccessKey: company.aws_iam_access_secret,
      // });
      const iot = new IoTClient({
        endpoint: iotendpoint,
        region: company.aws_region,
        credentials: {
          accessKeyId: company.aws_iam_access_key,
          secretAccessKey: company.aws_iam_access_secret,
        },
      });

      const iotdata = new IoTDataPlaneClient({
        region: company.aws_region,
        endpoint: company.aws_iot_end_point,
        credentials: {
          accessKeyId: company.aws_iam_access_key,
          secretAccessKey: company.aws_iam_access_secret,
        },
      });
      console.log("AWS-IOT-API-Call", new Date(), type, params)
      if (type == 'getThingShadow') {
         iotdata.send(
          new GetThingShadowCommand(params)
        ).then(result=>{
          const payloadString = new TextDecoder("utf-8").decode(result.payload);
          const shadow = JSON.parse(payloadString);
          let payload = {
            payload : JSON.stringify(shadow)
          }
          resolve(payload);
        }).catch(err=>{
          console.log("AWS-IOT-API-ERROR", new Date(), type, params, err)
          resolve(null);
        });
      } else if (type == 'updateThingShadow') {

        iotdata.send(
          new UpdateThingShadowCommand(params)
        ).then(result=>{
          resolve(result);
        }).catch(err=>{
          console.log("AWS-IOT-API-ERROR", new Date(), type, params, err)
          resolve(null);
        });
      } else if (type == 'deleteThingShadow') {
        iotdata.send(
          new DeleteThingShadowCommand(params)
        ).then(result=>{
          resolve(result);
        }).catch(err=>{
          console.log("AWS-IOT-API-ERROR", new Date(), type, params, err)
          resolve(null);
        });
      } else if (type == 'deleteThing') {
        iot.send(
          new DeleteThingCommand(params)
        ).then(result=>{
          resolve(result);
        }).catch(err=>{
          console.log("AWS-IOT-API-ERROR", new Date(), type, params, err)
          resolve(null);
        });
      } else if (type == 'publish') {

        iotdata.send(
          new PublishCommand(params)
        ).then(result=>{
          resolve(result);
        }).catch(err=>{
          console.log("AWS-IOT-API-ERROR", new Date(), type, params, err)
          resolve(null);
        });
      } else if (type == 'listThingsInThingGroup') {
        params["maxResults"] = 250
        iot.send(
          new ListThingsInThingGroupCommand(params)
        ).then(async(data)=>{
          let things = []
          if (data && data.things) {
            things = data.things
          }
          if (data && data.nextToken) {
            params["nextToken"] = data.nextToken
            let gatewaythings = await this.communicateWithAwsIot(params, company_id, type)
            if (gatewaythings && gatewaythings.things) {
              things = things.concat(gatewaythings.things)
            }
            resolve({ things });
          } else {
            resolve({ things });
          }
        }).catch(async(err)=>{
          console.log("AWS-IOT-API-ERROR", new Date(), type, params, err,typeof(err))
            try {
              // if(err && err.toString().includes('ThrottlingException')){
              //   setTimeout(await this.communicateWithAwsIot(params, company_id, type), 1000);
              // }else{
                resolve(null);
              // }
            } catch (error) {
              console.log("AWS-IOT-API-CATCH-ERROR",error)
              resolve(null);
            }
        });
      }
    });
  }
}

export default CommunicateWithAwsIotService;
