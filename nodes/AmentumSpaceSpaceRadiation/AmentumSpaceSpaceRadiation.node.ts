import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { trappedDescription } from './resources/trapped';
import { gcrDescription } from './resources/gcr';

export class AmentumSpaceSpaceRadiation implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Amentum Space Space Radiation',
                name: 'N8nDevAmentumSpaceSpaceRadiation',
                icon: { light: 'file:./amentum-space-space-radiation.svg', dark: 'file:./amentum-space-space-radiation.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Space radiation risks human cancer and spacecraft electronics failure. Primary types:',
                defaults: { name: 'Amentum Space Space Radiation' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAmentumSpaceSpaceRadiationApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Trapped",
					"value": "Trapped",
					"description": "AE9/AP9/SPM is a set of models developed by the US Air Force Research Laboratory that calculates the fluxes of trapped radiation (radiation belt and plasma particles in near-Earth space) for use in space system design,  mission planning, and other climatological applications. <br><br>\nA description of the AE9/AP9/SPM models, including energy ranges for which the respective models are valid, can be found <a href='https://www.vdl.afrl.af.mil/programs/ae9ap9/'>here</a>. <br><br>\nThe following endpoints wrap the original Ae9Ap9 code (version 1.50.001) which is available <a href='https://www.vdl.afrl.af.mil/programs/ae9ap9/downloads.php'>here</a>.  <br><br>\nNote: The AE9/AP9/SPM models use the International Geomagnetic Reference Field 12 that is valid for dates between decimal years 2015.0 and 2020.0. If a decimal year greater than 2020.0 is specified as input, the  IGRF values are approximated by those of 31st December 2019. According to the model authors, this approximation is insignificant compared to other uncertainties, and will  be improved with the release of v1.6 of the Ae9Ap9 code (scheduled for 2023).<br><br>\n"
				},
				{
					"name": "Gcr",
					"value": "Gcr",
					"description": "This endpoint provides access to Amentum's implementation of the  DLR Galactic Cosmic Radiation model.     <br><br> A description of the model can be found in the scientific article  <a href=\"https://www.sciencedirect.com/science/article/abs/pii/S0273117712005947\">\"A ready-to-use galactic cosmic ray model\"</a>,  Matthiä, Daniel, et al., Advances in Space Research 51.3 (2013): 329-338.  <br><br> It accounts for solar modulation using a single parameter, <i>W</i>,  derived from measurements of carbon flux by the Cosmic Ray Isotope Spectrometer aboard the Advanced Composition Explorer spacecraft.<br><br> A linear relationship between <i>W</i> and terrestrial based neutron monitor count rates (measured at the Oulu station in Finland) has been established:<br> W = -0.093 cr + 638.7 <br> Our implementation uses Oulu station count rates as input,  calculating galactic cosmic ray flux on a particular date. \n"
				}
			],
			"default": ""
		},
		...trappedDescription,
		...gcrDescription
                ],
        };
}
