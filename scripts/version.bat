@echo off
setlocal enabledelayedexpansion

:: Step 1: Generate changelog (without creating the tag)
echo Generating changelog...
cmd /c "npx semantic-release --no-ci --dry-run > changelog_raw.txt 2>&1"
if %errorlevel% neq 0 (
    echo Warning: semantic-release encountered an issue during changelog generation. Continuing to the next step...
) else (
    echo Changelog generated and saved to changelog.txt
)

:: Step 2: filter file
:: Remove lines that start with "["
echo Removing lines starting with "["...
> changelog.txt (
    for /f "usebackq delims=" %%i in ("changelog_raw.txt") do (
        echo %%i | findstr /b /v "[" >nul
        if not errorlevel 1 (
            echo %%i
        )
    )
)
:: Verify the result
if not exist changelog.txt (
    echo Filtering failed. changelog.txt is missing.
    exit /b 1
)
del changelog_raw.txt
echo Changelog filtered and saved to changelog.txt

:: step3: commit
echo committing changes...
git add changelog.txt
git commit -m "chore: update changelog"
git push origin release/prod


:: Step 4: Run semantic-release to create and push tag
echo Running semantic-release to create and push tag...
cmd /c "npx semantic-release --no-ci"
if %errorlevel% neq 0 (
    echo Error: semantic-release encountered an issue during tagging. Exiting script.
    exit /b %errorlevel%
)
del CHANGELOG.md
echo Script completed successfully.
