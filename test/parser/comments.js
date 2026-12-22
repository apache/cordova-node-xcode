/*
    Licensed to the Apache Software Foundation (ASF) under one
    or more contributor license agreements.  See the NOTICE file
    distributed with this work for additional information
    regarding copyright ownership.  The ASF licenses this file
    to you under the Apache License, Version 2.0 (the
    "License"); you may not use this file except in compliance
    with the License.  You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing,
    software distributed under the License is distributed on an
    "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
    KIND, either express or implied.  See the License for the
    specific language governing permissions and limitations
    under the License.
*/

const { describe, it } = require('node:test');
const assert = require('node:assert');

const PEG = require('pegjs');
const fs = require('fs');
const pbx = fs.readFileSync('test/parser/projects/comments.pbxproj', 'utf-8');
const grammar = fs.readFileSync('lib/parser/pbxproj.pegjs', 'utf-8');
const parser = PEG.generate(grammar);

// Cordova 1.8 has the Apache headers as comments in the pbxproj file
// I DON'T KNOW WHY
describe('parser/comments', () => {
    it('should ignore comments outside the main object', () => {
        parser.parse(pbx);
    });

    it('should allow asterisks inside inline comments', () => {
        const project = parser.parse(`// !$*UTF8*$!
{
    archiveVersion = 1;
    objects = {
        29B97313FDCFA39411CA2CEA /* Upload *.dSYM to Firebase */ = {
            isa = PBXProject;
        };
    };
    rootObject = 29B97313FDCFA39411CA2CEA /* Project object */;
}
`);

        assert.strictEqual(
            project.project.objects['29B97313FDCFA39411CA2CEA_comment'],
            'Upload *.dSYM to Firebase'
        );
        assert.strictEqual(
            project.project.objects['29B97313FDCFA39411CA2CEA'].isa,
            'PBXProject'
        );
    });
});
