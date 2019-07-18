#!/bin/bash
#script that build the project and upload it to the AWS S3 bucket
aws s3 cp build/ s3://bo-ac-milan-production --recursive --acl public-read --cache-control "no-cache"