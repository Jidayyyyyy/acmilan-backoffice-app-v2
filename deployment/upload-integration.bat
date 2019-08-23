cd C:\Users\user\bin
set AWS_DEFAULT_PROFILE=acmilan
aws s3 cp D:\projects\acmilan_backoffice_app\build\ s3://bo-ac-milan-integration --recursive --acl public-read --cache-control "no-cache"